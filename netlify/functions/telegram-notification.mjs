
export default {
  async formSubmitted(event) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      throw new Error("Missing Telegram credentials.");
    }

    const data = event.data || {};

    const name = data.name || "Not provided";
    const formType = data["form-name"] || "Job application";

    const message = [
      "🔔 NEW JOB APPLICATION",
      "",
      `👤 Applicant: ${name}`,
      `📄 Form: ${formType}`,
      "",
      "✅ A new application has been received.",
      "Check Netlify Forms for the submission."
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message
        })
      }
    );

    if (!response.ok) {
      throw new Error(
        `Telegram API error: ${await response.text()}`
      );
    }

    console.log("Telegram notification sent.");
  }
};
