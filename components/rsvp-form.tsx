"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Check } from "lucide-react"

export function RsvpForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [attendance, setAttendance] = useState("yes")
  const [alcohol, setAlcohol] = useState("")
  const [alcoholCustom, setAlcoholCustom] = useState("")

  const alcoholComplete =
    alcohol && (alcohol !== "custom" || alcoholCustom.trim().length > 0)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!alcoholComplete) return
    setSubmitError(null)
    setIsSubmitting(true)

    const form = e.currentTarget
    const firstName = (form.elements.namedItem("firstName") as HTMLInputElement).value.trim()
    const lastName = (form.elements.namedItem("lastName") as HTMLInputElement).value.trim()

    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          attendance,
          alcohol,
          alcoholCustom: alcohol === "custom" ? alcoholCustom.trim() : undefined,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { error?: string }

      if (!res.ok) {
        setSubmitError(data.error ?? "Не удалось отправить. Попробуйте ещё раз.")
        return
      }

      setIsSubmitted(true)
    } catch {
      setSubmitError("Нет связи с сервером. Проверьте интернет и попробуйте снова.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-2xl md:text-3xl font-light mb-4">Спасибо!</h3>
        <p className="text-muted-foreground">
          Мы получили ваш ответ и с нетерпением ждём встречи с вами!
        </p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-md mx-auto">
      <div className="space-y-2">
        <Label htmlFor="firstName" className="text-sm uppercase tracking-widest text-muted-foreground">
          Имя
        </Label>
        <Input
          id="firstName"
          name="firstName"
          required
          autoComplete="given-name"
          placeholder="Андрей"
          className="bg-card border-border focus:border-primary"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastName" className="text-sm uppercase tracking-widest text-muted-foreground">
          Фамилия
        </Label>
        <Input
          id="lastName"
          name="lastName"
          required
          autoComplete="family-name"
          placeholder="Иванов"
          className="bg-card border-border focus:border-primary"
        />
      </div>

      <div className="space-y-3">
        <Label className="text-sm uppercase tracking-widest text-muted-foreground">
          Вы придёте?
        </Label>
        <RadioGroup value={attendance} onValueChange={setAttendance} className="flex gap-6">
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="yes" id="yes" />
            <Label htmlFor="yes" className="font-normal cursor-pointer">
              С радостью приду!
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="no" id="no" />
            <Label htmlFor="no" className="font-normal cursor-pointer">
              К сожалению, нет
            </Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="alcohol" className="text-sm uppercase tracking-widest text-muted-foreground">
          Предпочтения по алкоголю
        </Label>
        <Select
          value={alcohol}
          onValueChange={(v) => {
            setAlcohol(v)
            if (v !== "custom") setAlcoholCustom("")
          }}
        >
          <SelectTrigger id="alcohol" className="w-full bg-card border-border focus:border-primary">
            <SelectValue placeholder="Выберите вариант" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="champagne">Шампанское / игристое</SelectItem>
            <SelectItem value="wine-white">Белое вино</SelectItem>
            <SelectItem value="wine-red">Красное вино</SelectItem>
            <SelectItem value="strong">Крепкий алкоголь</SelectItem>
            <SelectItem value="non-alco">Безалкогольные напитки</SelectItem>
            <SelectItem value="none">Не употребляю алкоголь</SelectItem>
            <SelectItem value="custom">Указать своё</SelectItem>
          </SelectContent>
        </Select>
        {alcohol === "custom" && (
          <div className="space-y-2 pt-1">
            <Label htmlFor="alcoholCustom" className="text-sm text-muted-foreground font-normal">
              Напишите, что предпочитаете
            </Label>
            <Input
              id="alcoholCustom"
              name="alcoholCustom"
              value={alcoholCustom}
              onChange={(e) => setAlcoholCustom(e.target.value)}
              placeholder="Например: только коктейль «Апероль»"
              className="bg-card border-border focus:border-primary"
              autoComplete="off"
            />
          </div>
        )}
      </div>

      {submitError && (
        <p className="text-sm text-destructive text-center" role="alert">
          {submitError}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting || !alcoholComplete}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-sm uppercase tracking-widest"
      >
        {isSubmitting ? "Отправка..." : "Подтвердить присутствие"}
      </Button>
    </form>
  )
}
