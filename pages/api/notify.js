export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { date, hour, minute } = req.body
  const token = process.env.TG_BOT_TOKEN
  const chatId = process.env.TG_CHAT_ID

  if (!token || !chatId) return res.status(500).json({ error: 'Bot not configured' })

  const pad = (n) => String(n).padStart(2, '0')
  const text = `🌸 Каныкей согласилась!\n\n📅 Дата: ${pad(date.d)}.${pad(date.m + 1)}.${date.y}\n🕐 Время: ${pad(hour)}:${pad(minute)}`

  const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text }),
  })

  if (!tgRes.ok) return res.status(500).json({ error: 'Telegram error' })
  res.status(200).json({ ok: true })
}
