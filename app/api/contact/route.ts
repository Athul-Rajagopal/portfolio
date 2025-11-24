// app/api/contact/route.ts
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type Body = { name?: string; email?: string; subject?: string; message?: string };

const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const CONTACT_TO = process.env.CONTACT_TO; // your business email

if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
    // This error will show on server start if env is missing
    console.warn("Missing SMTP env vars for /api/contact. Check SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_TO.");
}

export async function POST(req: Request) {
    try {
        const body = (await req.json()) as Body;

        // basic validation on server-side
        if (!body.name || !body.email || !body.message) {
            return NextResponse.json({ message: "Name, email and message are required." }, { status: 400 });
        }

        // build transporter
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port: SMTP_PORT,
            secure: SMTP_PORT === 465, // true for 465, false for other ports
            auth: {
                user: SMTP_USER,
                pass: SMTP_PASS,
            },
        });

        const subject = `[Website Contact] ${body.subject ?? "No subject"}`;
        const html = `
      <p><strong>From:</strong> ${body.name} &lt;${body.email}&gt;</p>
      <p><strong>Subject:</strong> ${body.subject ?? ""}</p>
      <hr/>
      <p>${(body.message ?? "").replace(/\n/g, "<br/>")}</p>
    `;

        await transporter.sendMail({
            from: `"Website Contact" <${SMTP_USER}>`,
            to: CONTACT_TO,
            replyTo: `${body.name} <${body.email}>`,
            subject,
            html,
        });

        return NextResponse.json({ message: "Message sent" }, { status: 200 });
    } catch (err: any) {
        console.error("Contact API error:", err);
        return NextResponse.json({ message: err?.message ?? "Server error" }, { status: 500 });
    }
}
