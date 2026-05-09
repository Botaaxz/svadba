"use client"

import { motion } from "framer-motion"

export function FloralDecoration({ className = "" }: { className?: string }) {
  return (
    <motion.div 
      className={`pointer-events-none select-none ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <svg
        viewBox="0 0 200 100"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left flourish */}
        <path
          d="M10 50 Q 30 30, 50 50 T 90 50"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-primary/30"
        />
        <path
          d="M20 50 Q 35 40, 50 50 T 80 50"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          className="text-primary/20"
        />
        
        {/* Center element */}
        <circle cx="100" cy="50" r="3" className="fill-primary/40" />
        <circle cx="100" cy="50" r="6" className="stroke-primary/20" strokeWidth="1" fill="none" />
        
        {/* Right flourish */}
        <path
          d="M190 50 Q 170 30, 150 50 T 110 50"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
          className="text-primary/30"
        />
        <path
          d="M180 50 Q 165 40, 150 50 T 120 50"
          stroke="currentColor"
          strokeWidth="0.5"
          fill="none"
          className="text-primary/20"
        />
        
        {/* Decorative dots */}
        <circle cx="45" cy="45" r="1.5" className="fill-accent/40" />
        <circle cx="155" cy="45" r="1.5" className="fill-accent/40" />
        <circle cx="70" cy="55" r="1" className="fill-primary/30" />
        <circle cx="130" cy="55" r="1" className="fill-primary/30" />
      </svg>
    </motion.div>
  )
}

export function Divider() {
  return (
    <div className="flex items-center justify-center gap-4 py-8">
      <div className="h-px w-16 bg-border" />
      <div className="w-2 h-2 rotate-45 border border-primary/40" />
      <div className="h-px w-16 bg-border" />
    </div>
  )
}
