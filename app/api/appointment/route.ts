import { NextRequest, NextResponse } from "next/server"

export const dynamic = 'force-dynamic'
export const revalidate = 0


// Replace this with your Google Apps Script Web App URL for the Appointment Sheet
const APPOINTMENT_SHEET_URL = process.env.APPOINTMENT_SHEET_URL || ""

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { fullName, phone, email, service, date, timeSlot, notes } = body

        if (!fullName || !phone || !email || !service || !date || !timeSlot) {
            return NextResponse.json(
                { success: false, message: "Missing required fields." },
                { status: 400 }
            )
        }

        if (!APPOINTMENT_SHEET_URL) {
            return NextResponse.json(
                { success: false, message: "Appointment sheet URL not configured." },
                { status: 500 }
            )
        }

        const response = await fetch(APPOINTMENT_SHEET_URL, {
            method: "POST",
            redirect: "follow",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
                action: "book",
                fullName,
                phone,
                email,
                service,
                date,
                timeSlot,
                notes: notes || "",
                submittedAt: new Date().toISOString(),
            }),
        })

        const responseText = await response.text()
        
        if (responseText.includes("<!DOCTYPE html>") || responseText.includes("<html")) {
            console.error("Apps Script returned HTML instead of JSON. Check deployment permissions.")
            return NextResponse.json(
                { success: false, message: "Apps Script permission error. Please make sure the Web App is deployed as 'Anyone'." },
                { status: 403 }
            )
        }

        let result
        try {
            result = JSON.parse(responseText)
        } catch (e) {
            console.error("Failed to parse Apps Script response as JSON:", responseText)
            return NextResponse.json(
                { success: false, message: "Invalid response from spreadsheet script." },
                { status: 500 }
            )
        }

        if (result.result === "success") {
            return NextResponse.json({ success: true })
        } else if (result.result === "conflict") {
            return NextResponse.json(
                { success: false, message: "This time slot is already booked. Please choose another." },
                { status: 409 }
            )
        } else {
            return NextResponse.json(
                { success: false, message: result.message || "Unknown script error." },
                { status: 500 }
            )
        }
    } catch (error: any) {
        console.error("Appointment form error:", error)
        return NextResponse.json(
            { success: false, message: error.message || "Server error. Please try again." },
            { status: 500 }
        )
    }
}

// GET: Fetch booked slots for a specific date
export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url)
        const date = searchParams.get("date")

        if (!date) {
            return NextResponse.json({ bookedSlots: [] })
        }

        if (!APPOINTMENT_SHEET_URL) {
            return NextResponse.json({ bookedSlots: [] })
        }

        const response = await fetch(
            `${APPOINTMENT_SHEET_URL}?action=getBooked&date=${encodeURIComponent(date)}&t=${Date.now()}`,
            { 
                method: "GET", 
                redirect: "follow",
                cache: 'no-store',
                headers: {
                    'Cache-Control': 'no-cache, no-store, must-revalidate',
                    'Pragma': 'no-cache'
                }
            }
        )

        const result = await response.json()
        return NextResponse.json({ bookedSlots: result.bookedSlots || [] })
    } catch (error) {
        console.error("Fetch booked slots error:", error)
        return NextResponse.json({ bookedSlots: [] })
    }
}
