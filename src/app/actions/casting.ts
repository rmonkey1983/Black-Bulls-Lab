"use server";

import { CONTACT_EMAIL } from "@/lib/constants";
import { supabase } from "@/lib/supabase";
import { escapeHtml } from "@/lib/html";

export async function submitCasting(formData: FormData) {
    // Extract fields
    const field = (key: string) => {
        const value = formData.get(key);
        return typeof value === "string" ? value.trim() : "";
    };
    const name = field("name");
    const email = field("email");
    const phone = field("phone");
    const age = field("age");
    const signature_song = field("signature_song");
    const media_link = field("media_link");

    const honeypot = formData.get("b_contact_name") as string;

    // 1. Check honeypot
    if (honeypot) return { success: false, error: "Spam detected." };

    // Basic validation
    if (!name || !email || !phone || !signature_song) {
        return { success: false, error: "Tutti i campi obbligatori devono essere compilati." };
    }

    if (!email.includes("@")) {
        return { success: false, error: "Inserisci un indirizzo email valido." };
    }

    try {
        const { error } = await supabase
            .from("golden_voice_casting")
            .insert([
                {
                    name,
                    email,
                    phone,
                    age: age || null,
                    signature_song,
                    media_link: media_link || null,
                }
            ]);

        if (error) {
            console.error("Supabase insert error:", error);
            return {
                success: false,
                error: "Si è verificato un errore durante l'invio della candidatura. Riprova più tardi."
            };
        }

        // Send Notification Email to Admin
        try {
            const { Resend } = await import("resend");
            const resend = new Resend(process.env.RESEND_API_KEY);
            await resend.emails.send({
                from: "Black Bulls Lab <info@blackbullslab.com>",
                to: [CONTACT_EMAIL],
                subject: `Nuova Candidatura Casting: ${name.replace(/[\r\n]+/g, " ").slice(0, 120)}`,
                html: `
                    <h2>Nuova candidatura per The Golden Voice</h2>
                    <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p><strong>Telefono:</strong> ${escapeHtml(phone)}</p>
                    <p><strong>Età:</strong> ${escapeHtml(age)}</p>
                    <p><strong>Brano:</strong> ${escapeHtml(signature_song)}</p>
                    <p><strong>Media Link:</strong> ${escapeHtml(media_link || "Nessuno")}</p>
                    <hr />
                    <p><em>Gestisci la candidatura dalla dashboard Supabase.</em></p>
                `,
            });
        } catch (emailErr) {
            console.error("Non-critical error: failed to send casting notification email", emailErr);
        }

        return { success: true, message: "Richiesta inviata. Ti ricontattiamo quando il concorso sarà definito." };
    } catch (err) {
        console.error("Unexpected error submitting casting:", err);
        return {
            success: false,
            error: "Si è verificato un errore imprevisto. Riprova più tardi."
        };
    }
}
