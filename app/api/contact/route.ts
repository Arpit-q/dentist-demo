import { NextRequest, NextResponse } from "next/server"

// Replace this with your Google Apps Script Web App URL for the Contact Sheet
const CONTACT_SHEET_URL = process.env.CONTACT_SHEET_URL || ""

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fullName, email, phone, subject, message } = body

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields." },
        { status: 400 }
      )
    }

    if (!CONTACT_SHEET_URL) {
      return NextResponse.json(
        { success: false, message: "Contact sheet URL not configured." },
        { status: 500 }
      )
    }

    const response = await fetch(CONTACT_SHEET_URL, {
      method: "POST",
      redirect: "follow",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        fullName,
        email,
        phone: phone || "",
        subject,
        message,
        submittedAt: new Date().toISOString(),
      }),
    })

    const result = await response.json()

    if (result.result === "success") {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { success: false, message: result.message || "Unknown error." },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json(
      { success: false, message: "Server error. Please try again." },
      { status: 500 }
    )
  }
}
