import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
    try {
        const { name, email, message } = await req.json();

        // Ensure variables exist or use ethereal test account fallback
        let transporter;
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            transporter = nodemailer.createTransport({
                service: 'gmail', // You can change this based on SMTP provider
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
            });
        } else {
            // Ethereal Email for dev testing if `.env.local` is missing
            const testAccount = await nodemailer.createTestAccount();
            transporter = nodemailer.createTransport({
                host: "smtp.ethereal.email",
                port: 587,
                secure: false, // true for 465, false for other ports
                auth: {
                    user: testAccount.user,
                    pass: testAccount.pass,
                },
            });
            console.warn("⚠️ Warning: No EMAIL_USER and EMAIL_PASS provided in env. Using test account.");
        }

        const mailOptions = {
            from: process.env.EMAIL_USER || '"Portfolio Form" <test@ethereal.email>',
            to: process.env.RECEIVER_EMAIL || process.env.EMAIL_USER || email, // Sending to themselves if receiver not provided
            subject: `New Portfolio Contact Message from ${name}`,
            text: `You received a message from ${name} (${email}):\n\n${message}`,
            html: `
                <div style="font-family: sans-serif; padding: 20px;">
                    <h2>New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong></p>
                    <blockquote style="border-left: 4px solid #ccc; padding-left: 10px; color: #555;">
                        ${message}
                    </blockquote>
                </div>
            `,
        };

        const info = await transporter.sendMail(mailOptions);
        
        // Log preview URL if using Ethereal
        if (!process.env.EMAIL_USER) {
            console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        }

        return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
    } catch (error) {
        console.error('Error sending email:', error);
        return NextResponse.json({ success: false, message: 'Failed to send message.' }, { status: 500 });
    }
}
