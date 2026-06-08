import * as React from 'react'
import { render } from '@react-email/components'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { TEMPLATES } from '@/lib/email-templates/registry'

const SITE_NAME = 'LOQORA'
const SENDER_DOMAIN = 'notify.loqora.es'
const FROM_DOMAIN = 'loqora.es'

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(3).max(60),
  sector: z.string().trim().max(120).optional().default(''),
  message: z.string().trim().max(4000).optional().default(''),
  language: z.string().trim().max(8).optional().default('en'),
})

function generateToken(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const Route = createFileRoute('/api/public/contact')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const supabaseUrl = process.env.SUPABASE_URL
        const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
        if (!supabaseUrl || !supabaseServiceKey) {
          console.error('Contact form: missing Supabase env')
          return Response.json({ error: 'Server configuration error' }, { status: 500 })
        }

        let body: unknown
        try {
          body = await request.json()
        } catch {
          return Response.json({ error: 'Invalid JSON' }, { status: 400 })
        }

        const parsed = ContactSchema.safeParse(body)
        if (!parsed.success) {
          return Response.json(
            { error: 'Invalid input', details: parsed.error.flatten() },
            { status: 400 },
          )
        }
        const data = parsed.data

        const entry = TEMPLATES['contact-request']
        if (!entry) {
          console.error('Contact form: template not registered')
          return Response.json({ error: 'Template missing' }, { status: 500 })
        }

        const submittedAt = new Date().toISOString()
        const templateData = {
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone,
          sector: data.sector || '—',
          message: data.message || '—',
          language: data.language || '—',
          submittedAt,
        }

        const element = React.createElement(entry.component, templateData)
        const html = await render(element)
        const text = await render(element, { plainText: true })

        const subject =
          typeof entry.subject === 'function' ? entry.subject(templateData) : entry.subject
        const recipient = entry.to || 'info@loqora.es'
        const normalizedRecipient = recipient.toLowerCase()
        const messageId = crypto.randomUUID()

        const { createClient } = await import('@supabase/supabase-js')
        const supabase = createClient(supabaseUrl, supabaseServiceKey, {
          auth: { persistSession: false, autoRefreshToken: false },
        })

        // Suppression check (fail-closed)
        const { data: suppressed, error: suppressionError } = await supabase
          .from('suppressed_emails')
          .select('id')
          .eq('email', normalizedRecipient)
          .maybeSingle()

        if (suppressionError) {
          console.error('Contact form: suppression check failed', suppressionError)
          return Response.json({ error: 'Failed to verify recipient' }, { status: 500 })
        }
        if (suppressed) {
          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: 'contact-request',
            recipient_email: recipient,
            status: 'suppressed',
            metadata: { name: data.name, company: data.company, email: data.email, phone: data.phone, sector: data.sector },
          })
          return Response.json({ success: false, reason: 'email_suppressed' })
        }

        // Get-or-create unsubscribe token for recipient
        let unsubscribeToken: string
        const { data: existingToken, error: tokenLookupError } = await supabase
          .from('email_unsubscribe_tokens')
          .select('token, used_at')
          .eq('email', normalizedRecipient)
          .maybeSingle()

        if (tokenLookupError) {
          console.error('Contact form: token lookup failed', tokenLookupError)
          return Response.json({ error: 'Failed to prepare email' }, { status: 500 })
        }

        if (existingToken && !existingToken.used_at) {
          unsubscribeToken = existingToken.token
        } else {
          unsubscribeToken = generateToken()
          const { error: tokenUpsertError } = await supabase
            .from('email_unsubscribe_tokens')
            .upsert(
              { token: unsubscribeToken, email: normalizedRecipient },
              { onConflict: 'email', ignoreDuplicates: true },
            )
          if (tokenUpsertError) {
            console.error('Contact form: token upsert failed', tokenUpsertError)
            return Response.json({ error: 'Failed to prepare email' }, { status: 500 })
          }
          const { data: storedToken, error: storedTokenError } = await supabase
            .from('email_unsubscribe_tokens')
            .select('token')
            .eq('email', normalizedRecipient)
            .maybeSingle()
          if (storedTokenError || !storedToken) {
            console.error('Contact form: failed to store unsubscribe token', storedTokenError)
            return Response.json({ error: 'Failed to prepare email' }, { status: 500 })
          }
          unsubscribeToken = storedToken.token
        }

        const { error: pendingLogError } = await supabase.from('email_send_log').insert({
          message_id: messageId,
          template_name: 'contact-request',
          recipient_email: recipient,
          status: 'pending',
          metadata: { name: data.name, company: data.company, email: data.email, phone: data.phone, sector: data.sector },
        })

        if (pendingLogError) {
          console.error('Contact form: pending log insert failed', pendingLogError)
          return Response.json({ error: 'Failed to record submission' }, { status: 500 })
        }

        const { error: enqueueError } = await supabase.rpc('enqueue_email', {
          queue_name: 'transactional_emails',
          payload: {
            message_id: messageId,
            to: recipient,
            from: `${SITE_NAME} <noreply@${FROM_DOMAIN}>`,
            sender_domain: SENDER_DOMAIN,
            reply_to: data.email,
            subject,
            html,
            text,
            purpose: 'transactional',
            label: 'contact-request',
            idempotency_key: messageId,
            unsubscribe_token: unsubscribeToken,
            queued_at: submittedAt,
          },
        })

        if (enqueueError) {
          console.error('Contact form: enqueue failed', enqueueError)
          await supabase.from('email_send_log').insert({
            message_id: messageId,
            template_name: 'contact-request',
            recipient_email: recipient,
            status: 'failed',
            error_message: 'Failed to enqueue email',
            metadata: { name: data.name, company: data.company, email: data.email, phone: data.phone, sector: data.sector },
          })
          return Response.json({ error: 'Failed to queue email' }, { status: 500 })
        }

        return Response.json({ success: true, queued: true })
      },
    },
  },
})
