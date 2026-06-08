import { createServerFn } from "@tanstack/react-start";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

export const getContactSubmissions = createServerFn({ method: "GET" }).handler(
  async () => {
    const { data, error } = await supabaseAdmin
      .from("email_send_log")
      .select("message_id, template_name, recipient_email, status, metadata, created_at")
      .eq("template_name", "contact-request")
      .order("created_at", { ascending: false })
      .limit(40);

    if (error) {
      console.error("getContactSubmissions error:", error);
      throw new Error("Failed to fetch contact submissions");
    }

    // Deduplicate by message_id, keeping latest status per message
    const seen = new Map<string, (typeof data)[number]>();
    for (const row of data ?? []) {
      if (row.message_id && !seen.has(row.message_id)) {
        seen.set(row.message_id, row);
      }
    }

    return Array.from(seen.values()).slice(0, 20);
  }
);

