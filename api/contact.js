import { createClient } from "@supabase/supabase-js";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const { name, email, message } = req.body ?? {};

    if (
        typeof name !== "string" || !name.trim() || name.length > 100 ||
        typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || email.length > 254 ||
        typeof message !== "string" || !message.trim() || message.length > 5000
    ) {
        return res.status(400).json({ error: "Invalid form details" });
    }

    const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const { error } = await supabase.from("Contact_Messages").insert({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
    });

    if (error) {
        return res.status(500).json({ error: "Message save nahi hua" });
    }

    return res.status(201).json({ success: true });
}