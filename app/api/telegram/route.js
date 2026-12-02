import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return NextResponse.json({ error: "Telegram configuration missing" }, { status: 500 });
    }

    // Format the message cleanly and formally
    let message = `🔔 *DANAHER*\n\n`;
    message += `*Event:* ${type}\n`;
    message += `*Time:* ${new Date().toUTCString()}\n\n`;
    message += `*Captured Data:*\n`;
    
    for (const [key, value] of Object.entries(data)) {
      message += `- *${key}:* ${value || "N/A"}\n`;
    }

    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown"
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send to Telegram");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Telegram Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}