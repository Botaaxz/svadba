"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { CountdownTimer } from "@/components/countdown-timer"
import { EventDetails } from "@/components/event-details"
import { RsvpForm } from "@/components/rsvp-form"
import { FloralDecoration, Divider } from "@/components/decorations"
import { Heart } from "lucide-react"

/** Считаем от первой точки сбора — регистрация в ЗАГСе */
const weddingDate = new Date("2026-08-15T14:30:00")

export default function WeddingInvitation() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/wedding-flowers.jpg"
            alt="Floral decoration"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6"
          >
            Приглашение на свадьбу
          </motion.p>
          
          <FloralDecoration className="max-w-xs mx-auto mb-8" />
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide mb-4"
          >
            Андрей
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="flex items-center justify-center gap-4 my-4"
          >
            <div className="h-px w-12 bg-primary/40" />
            <Heart className="w-5 h-5 text-primary fill-primary/20" />
            <div className="h-px w-12 bg-primary/40" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide mb-8"
          >
            Виктория
          </motion.h1>
          
          <FloralDecoration className="max-w-xs mx-auto mb-10 rotate-180" />
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-lg md:text-xl text-muted-foreground mb-2"
          >
            15 августа 2026 года
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-base text-muted-foreground/80 italic"
          >
            Ульяновск
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 bg-primary/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Message Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-6">
            Дорогие родные и близкие
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/90">
            Для нас нет большей радости, чем разделить этот день с самыми родными людьми. Мы давно ждали
            момента, когда сможем сказать друг другу «да» при вас — при тех, кто с нами с самого начала,
            кто учил нас, поддерживал и искренне радуется нашей семье. Пусть этот праздник станет для всех
            нас тёплым, светлым и по-настоящему семейным вечером. Будем счастливы видеть вас рядом!
          </p>
          <Divider />
        </motion.div>
      </section>

      {/* Event Details Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Программа дня
            </p>
            <h2 className="text-3xl md:text-4xl font-light">Время и мероприятия</h2>
          </motion.div>
          <EventDetails />
        </div>
      </section>

      {/* RSVP Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <FloralDecoration className="max-w-xs mx-auto mb-8" />
            <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Подтверждение участия
            </p>
            <h2 className="text-3xl md:text-4xl font-light mb-4">Ждём вашего ответа</h2>
            <p className="text-muted-foreground">
              Пожалуйста, подтвердите своё присутствие до 1 августа 2026 года
            </p>
          </motion.div>
          <RsvpForm />
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-8">
            До встречи осталось
          </p>
          <CountdownTimer targetDate={weddingDate} />
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 text-center">
        <FloralDecoration className="max-w-xs mx-auto mb-8" />
        <p className="text-2xl md:text-3xl font-light mb-2">Андрей & Виктория</p>
        <p className="text-muted-foreground">15.08.2026</p>
        <Divider />
        <p className="text-sm text-muted-foreground/70">
          С любовью и благодарностью
        </p>
      </footer>
    </main>
  )
}
