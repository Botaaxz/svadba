"use client"

import { motion } from "framer-motion"
import { MapPin, Clock, Calendar, Heart, Utensils } from "lucide-react"

/** Координаты для ссылок «Открыть на карте» (Яндекс). При необходимости уточните. */
const VENUE_MAP_POINTS = [
  {
    id: "zags",
    label: "ЗАГС",
    address: "Брестская улица, 78 к2",
    lon: 48.5486,
    lat: 54.3606,
  },
  {
    id: "banquet",
    label: "Банкет",
    address: "улица Врача Михайлова, 51",
    lon: 48.5274035,
    lat: 54.3523601,
  },
] as const

function yandexOpenPlaceUrl(lon: number, lat: number) {
  return `https://yandex.ru/maps/?pt=${lon}%2C${lat}&z=17&l=map`
}

const timeline = [
  {
    time: "14:30",
    title: "ЗАГС",
    description: "Торжественная регистрация брака",
    icon: Heart,
  },
  {
    time: "17:00",
    title: "Банкет",
    description: "Праздничный ужин и поздравления, до 23:00",
    icon: Utensils,
  },
]

export function EventDetails() {
  return (
    <div className="space-y-12">
      {/* Venue Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-8"
      >
        <div className="flex items-center justify-center gap-2 text-primary">
          <MapPin className="w-5 h-5" />
          <span className="text-sm uppercase tracking-widest">Место проведения</span>
        </div>

        <div className="space-y-6 max-w-lg mx-auto text-left md:text-center">
          {VENUE_MAP_POINTS.map((venue) => (
            <div key={venue.id}>
              <h3 className="text-lg font-medium mb-1">{venue.label}</h3>
              <p className="text-muted-foreground text-sm md:text-base">{venue.address}</p>
              <a
                href={yandexOpenPlaceUrl(venue.lon, venue.lat)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline mt-3"
              >
                Открыть на карте →
              </a>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Date & Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16"
      >
        <div className="flex items-center gap-3">
          <Calendar className="w-5 h-5 text-primary" />
          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground">Дата</p>
            <p className="text-lg">15 августа 2026</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-primary" />
          <div>
            <p className="text-sm uppercase tracking-widest text-muted-foreground">Начало дня</p>
            <p className="text-lg">14:30 (ЗАГС)</p>
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-2xl mx-auto">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

        {timeline.map((event, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex items-center gap-4 md:gap-8 py-6 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"} hidden md:block`}>
              <p className="text-2xl font-light text-primary">{event.time}</p>
            </div>

            <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center md:-translate-x-1/2 z-10">
              <event.icon className="w-4 h-4 text-primary" />
            </div>

            <div className={`flex-1 pl-16 md:pl-0 ${index % 2 === 0 ? "md:text-left" : "md:text-right"}`}>
              <p className="text-2xl font-light text-primary md:hidden">{event.time}</p>
              <h4 className="text-lg font-medium">{event.title}</h4>
              <p className="text-muted-foreground text-sm">{event.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
