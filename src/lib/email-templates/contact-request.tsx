import * as React from 'react'
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'
import type { TemplateEntry } from './registry'
import { SITE_CONFIG } from '@/config/site-config'

interface Props {
  name?: string
  company?: string
  email?: string
  phone?: string
  sector?: string
  message?: string
  language?: string
  submittedAt?: string
}

const ContactRequestEmail = ({
  name = '—',
  company = '—',
  email = '—',
  phone = '—',
  sector = '—',
  message = '—',
  language = '—',
  submittedAt = '—',
}: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New LOQORA Private Operational Review Request from {name}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Private Operational Review Request</Heading>
        <Text style={intro}>
          A new request was submitted from the LOQORA website.
        </Text>

        <Section style={card}>
          <Row label="Name" value={name} />
          <Row label="Company" value={company} />
          <Row label="Email" value={email} />
          <Row label="Phone" value={phone} />
          <Row label="Selected sector" value={sector} />
          <Hr style={hr} />
          <Text style={labelStyle}>Message</Text>
          <Text style={messageStyle}>{message}</Text>
          <Hr style={hr} />
          <Row label="Language" value={language} />
          <Row label="Submitted at" value={submittedAt} />
        </Section>

        <Text style={footer}>LOQORA — notify.loqora.es</Text>
      </Container>
    </Body>
  </Html>
)

const Row = ({ label, value }: { label: string; value: string }) => (
  <Text style={rowStyle}>
    <span style={labelInline}>{label}: </span>
    <span style={valueInline}>{value}</span>
  </Text>
)

export const template = {
  component: ContactRequestEmail,
  subject: 'New LOQORA Private Operational Review Request',
  displayName: 'Contact request — Private Review',
  to: SITE_CONFIG.contact.email,
  previewData: {
    name: 'Jane Doe',
    company: 'Acme Hospitality',
    email: 'jane@acme.com',
    phone: '+34 600 000 000',
    sector: '50 – 200',
    message: 'We would like to explore LOQORA for our group of 6 hotels.',
    language: 'en',
    submittedAt: '2026-06-04 12:00 UTC',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif" }
const container = { maxWidth: '560px', margin: '0 auto', padding: '32px 24px' }
const h1 = { fontSize: '22px', fontWeight: 600, color: '#0f172a', margin: '0 0 8px' }
const intro = { fontSize: '14px', color: '#475569', margin: '0 0 24px' }
const card = { border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px 22px', backgroundColor: '#f8fafc' }
const rowStyle = { fontSize: '14px', color: '#0f172a', margin: '6px 0', lineHeight: '1.5' }
const labelInline = { color: '#64748b', fontWeight: 500 }
const valueInline = { color: '#0f172a', fontWeight: 600 }
const labelStyle = { fontSize: '13px', color: '#64748b', fontWeight: 500, margin: '8px 0 4px' }
const messageStyle = { fontSize: '14px', color: '#0f172a', margin: '0', lineHeight: '1.6', whiteSpace: 'pre-wrap' as const }
const hr = { border: 'none', borderTop: '1px solid #e2e8f0', margin: '14px 0' }
const footer = { fontSize: '12px', color: '#94a3b8', textAlign: 'center' as const, marginTop: '24px' }
