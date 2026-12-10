import { NextRequest, NextResponse } from "next/server"
import { leadRecipient, mailSender, mailTransporter } from "@/lib/mail"
import { LeadDetails, renderAutoReply, renderLeadNotification } from "@/lib/email-templates"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, company, service, budget, timeline, message } = body

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      )
    }

    const lead: LeadDetails = { name, email, phone, company, service, budget, timeline, message }
    const notification = renderLeadNotification(lead, "contact")
    const reply = renderAutoReply(lead, "contact")

    await mailTransporter.sendMail({
      from: `"RYX Website" <${mailSender}>`,
      to: leadRecipient,
      replyTo: email,
      ...notification,
    })

    await mailTransporter.sendMail({
      from: `"RYX Tech" <${mailSender}>`,
      to: email,
      ...reply,
    })

    return NextResponse.json({ success: true, message: "Email sent successfully" })
  } catch (error: unknown) {
    const errMsg = error instanceof Error ? error.message : "Unknown error"
    console.error("Contact email error:", errMsg)
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    )
  }
}
