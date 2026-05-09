import { NextResponse } from "next/server"
import { z } from "zod"

const ALCOHOL_LABELS: Record<string, string> = {
  champagne: "Шампанское / игристое",
  "wine-white": "Белое вино",
  "wine-red": "Красное вино",
  strong: "Крепкий алкоголь",
  "non-alco": "Безалкогольные напитки",
  none: "Не употребляю алкоголь",
  custom: "Своё",
}

const bodySchema = z
  .object({
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    attendance: z.enum(["yes", "no"]),
    alcohol: z.string().min(1).max(50),
    alcoholCustom: z.string().max(500).optional(),
  })
  .refine(
    (d) => d.alcohol !== "custom" || (d.alcoholCustom?.trim().length ?? 0) > 0,
    { message: "Укажите своё предпочтение по напиткам", path: ["alcoholCustom"] },
  )

function formatRsvpMessage(data: z.infer<typeof bodySchema>): string {
  const attendance = data.attendance === "yes" ? "Приду" : "Не приду"
  const alcoholDetail =
    data.alcohol === "custom"
      ? (data.alcoholCustom ?? "").trim()
      : ALCOHOL_LABELS[data.alcohol] ?? data.alcohol

  return [
    "Новая заявка на свадьбу",
    "",
    `Имя: ${data.firstName} ${data.lastName}`,
    `Присутствие: ${attendance}`,
    `Алкоголь: ${alcoholDetail}`,
  ].join("\n")
}

type TelegramSendResult = { ok: true } | { ok: false; detail: string }

async function sendTelegram(text: string): Promise<TelegramSendResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return { ok: false, detail: "Не заданы TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID" }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    })
    if (res.ok) return { ok: true }

    let detail = `HTTP ${res.status}`
    try {
      const data = (await res.json()) as { description?: string }
      const d = data.description ?? ""
      detail = d
      if (d.includes("chat not found")) {
        detail =
          "Telegram не знает этот чат: откройте бота в личке и нажмите «Запустить» / напишите любое сообщение, затем проверьте TELEGRAM_CHAT_ID."
      } else if (d.includes("bot was blocked")) {
        detail = "Бот заблокирован у получателя — разблокируйте бота и попробуйте снова."
      } else if (d.includes("Unauthorized") || res.status === 401) {
        detail = "Неверный TELEGRAM_BOT_TOKEN — создайте новый в @BotFather."
      }
    } catch {
      /* keep detail */
    }
    return { ok: false, detail }
  } catch {
    return { ok: false, detail: "Сеть недоступна или Telegram не ответил" }
  }
}

async function sendDiscord(text: string): Promise<boolean> {
  const url = process.env.RSVP_DISCORD_WEBHOOK_URL?.trim()
  if (!url) return false

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: text.slice(0, 2000) }),
    })
    return res.ok
  } catch {
    return false
  }
}

export async function POST(request: Request) {
  const hasTelegram =
    Boolean(process.env.TELEGRAM_BOT_TOKEN?.trim()) &&
    Boolean(process.env.TELEGRAM_CHAT_ID?.trim())
  const hasDiscord = Boolean(process.env.RSVP_DISCORD_WEBHOOK_URL?.trim())

  if (!hasTelegram && !hasDiscord) {
    return NextResponse.json(
      {
        error:
          "Заявки не настроены: задайте TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID или RSVP_DISCORD_WEBHOOK_URL в переменных окружения.",
      },
      { status: 503 },
    )
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ error: "Некорректный JSON" }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    const flat = parsed.error.flatten()
    const fieldMsg = Object.values(flat.fieldErrors)
      .flat()
      .filter((m): m is string => typeof m === "string" && m.length > 0)[0]
    const msg = fieldMsg ?? flat.formErrors[0] ?? "Проверьте поля формы"
    return NextResponse.json({ error: msg }, { status: 400 })
  }

  const text = formatRsvpMessage(parsed.data)

  const telegramResult = hasTelegram ? await sendTelegram(text) : null
  const discordOk = hasDiscord ? await sendDiscord(text) : false

  const telegramOk = telegramResult?.ok === true
  const ok = telegramOk || discordOk

  if (!ok) {
    const telegramErr =
      telegramResult && !telegramResult.ok ? telegramResult.detail : null
    const error =
      telegramErr ??
      (hasDiscord ? "Не удалось отправить в Discord." : null) ??
      "Не удалось отправить заявку. Попробуйте позже или напишите нам напрямую."
    return NextResponse.json({ error }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}
