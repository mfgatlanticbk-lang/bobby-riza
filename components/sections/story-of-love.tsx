"use client"

import React from "react"
import localFont from "next/font/local"
import { motion } from "motion/react"
import { Cinzel } from "next/font/google"
import { useSiteConfig } from "@/hooks/use-site-config"
import Stack from "@/components/stack"

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
})

const theSeasons = localFont({
  src: "../../Font/Fontspring-DEMO-theseasons-reg.otf",
  display: "swap",
  variable: "--font-the-seasons",
})

const aboveTheBeyond = localFont({
  src: "../../Font/above-the-beyond-script.otf",
  display: "swap",
  variable: "--font-above-beyond",
})

const STORY_PHOTOS = [
  { id: 1, img: "/gallery-design/boxes (1).png" },
  { id: 2, img: "/gallery-design/boxes (2).png" },
  { id: 3, img: "/gallery-design/boxes (3).png" },
] as const

function OrnamentalDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center justify-center ${compact ? "gap-1.5" : "gap-2"}`}>
      <span
        className={`h-px ${compact ? "w-6 sm:w-10" : "w-8 sm:w-12"}`}
        style={{
          background:
            "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-motif-deep) 38%, transparent))",
        }}
      />
      <span className="h-0.5 w-0.5 rounded-full bg-motif-deep/45 sm:h-1 sm:w-1" aria-hidden />
      <span
        className={`h-px ${compact ? "w-6 sm:w-10" : "w-8 sm:w-12"}`}
        style={{
          background:
            "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-motif-deep) 38%, transparent))",
        }}
      />
    </div>
  )
}

function CoupleLabel({ groom, bride }: { groom: string; bride: string }) {
  const lineStyle = {
    background:
      "linear-gradient(to right, transparent, color-mix(in srgb, var(--color-welcome-navy) 35%, transparent))",
  }

  return (
    <div className="flex items-center justify-center gap-2.5 pt-1 sm:gap-3.5 sm:pt-1.5">
      <span className="h-px w-5 sm:w-7 md:w-9" style={lineStyle} aria-hidden />
      <p
        className={`${cinzel.className} shrink-0 py-0.5 text-[0.525rem] font-semibold uppercase leading-normal tracking-[0.34em] min-[400px]:text-[0.55rem] min-[400px]:tracking-[0.38em] sm:text-[0.575rem] sm:tracking-[0.44em]`}
        style={{ color: "var(--color-welcome-navy)" }}
      >
        {groom}
        <span
          className={`${aboveTheBeyond.className} mx-1.5 inline-block normal-case tracking-normal sm:mx-2`}
          style={{
            fontSize: "1.35em",
            color: "var(--color-welcome-green)",
            verticalAlign: "middle",
          }}
          aria-hidden
        >
          &
        </span>
        {bride}
      </p>
      <span
        className="h-px w-5 sm:w-7 md:w-9"
        style={{
          background:
            "linear-gradient(to left, transparent, color-mix(in srgb, var(--color-welcome-navy) 35%, transparent))",
        }}
        aria-hidden
      />
    </div>
  )
}

function LayeredStoryTitle() {
  return (
    <h2
      className="relative mx-auto w-full max-w-full text-center"
      style={
        {
          "--story-size": "clamp(2.15rem, 11vw, 6.5rem)",
          "--script-size": "clamp(1.2rem, 5vw, 3rem)",
          "--script-overlap": "clamp(-0.9rem, -3.8vw, -2.2rem)",
        } as React.CSSProperties
      }
    >
      <span
        className={`${theSeasons.className} block uppercase leading-[0.78] tracking-[0.08em] min-[400px]:tracking-[0.11em] sm:tracking-[0.15em] md:tracking-[0.18em]`}
        style={{
          fontSize: "var(--story-size)",
          color: "var(--color-welcome-navy)",
        }}
      >
        Our Story
      </span>

      <span
        aria-hidden
        className={`${aboveTheBeyond.className} relative z-10 mx-auto block w-fit max-w-full px-1 leading-[0.88] sm:leading-[0.9]`}
        style={{
          marginTop: "var(--script-overlap)",
          fontSize: "var(--script-size)",
          color: "var(--color-welcome-green)",
          textShadow:
            "0 1px 0 color-mix(in srgb, var(--color-welcome-bg) 95%, white), 0 0 10px color-mix(in srgb, var(--color-welcome-bg) 65%, white)",
        }}
      >
        of love
      </span>

      <span className="sr-only"> of love</span>
    </h2>
  )
}

function PhotoDeck() {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 sm:gap-4"
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div
        className="relative mx-auto flex items-center justify-center rounded-2xl px-3 py-5 sm:px-4 sm:py-6"
        style={{
          background: "var(--color-welcome-bg-soft)",
          border: "1px solid color-mix(in srgb, var(--color-motif-deep) 10%, transparent)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-70"
          style={{
            background:
              "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-welcome-green) 10%, transparent) 0%, transparent 70%)",
          }}
        />
        <Stack
          randomRotation
          sensitivity={160}
          sendToBackOnClick={false}
          cardDimensions={{ width: 200, height: 248 }}
          cardsData={[...STORY_PHOTOS]}
          animationConfig={{ stiffness: 260, damping: 22 }}
        />
      </div>

      <p
        className={`${cinzel.className} text-[0.5rem] font-medium uppercase tracking-[0.22em] sm:text-[0.525rem] sm:tracking-[0.26em]`}
        style={{ color: "var(--color-welcome-heading)" }}
      >
        Drag the cards to explore
      </p>
    </motion.div>
  )
}

export function StoryOfLove() {
  const siteConfig = useSiteConfig()
  const brideName = siteConfig.couple.brideNickname || siteConfig.couple.bride
  const groomName = siteConfig.couple.groomNickname || siteConfig.couple.groom

  return (
    <section
      id="story-of-love"
      className={`${theSeasons.variable} ${aboveTheBeyond.variable} relative px-3 py-5 sm:px-5 sm:py-7 md:px-6 md:py-9`}
    >
      <div className="relative mx-auto w-full max-w-xl sm:max-w-2xl">
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative min-w-0 overflow-visible rounded-lg border px-4 pt-6 pb-10 sm:rounded-xl sm:px-7 sm:pt-7 sm:pb-12 md:rounded-2xl md:px-8 md:pt-8 md:pb-14"
          style={{
            background: "var(--color-welcome-bg)",
            borderColor: "color-mix(in srgb, var(--color-motif-deep) 14%, transparent)",
            boxShadow:
              "0 8px 28px color-mix(in srgb, var(--color-motif-deep) 7%, transparent), inset 0 1px 0 color-mix(in srgb, white 70%, transparent)",
          }}
        >
          <div className="wedding-frame-inner hidden min-[400px]:block" aria-hidden />

          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-5 top-0 h-px sm:inset-x-8"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--color-motif-yellow), transparent)",
            }}
          />

          <header className="relative overflow-visible space-y-3 px-2 pt-4 pb-5 sm:space-y-3.5 sm:px-3 sm:pt-5 sm:pb-6 md:space-y-4 md:pt-6 md:pb-7">
            <CoupleLabel groom={groomName} bride={brideName} />
            <LayeredStoryTitle />
            <div className="pt-2 sm:pt-2.5">
              <OrnamentalDivider compact />
            </div>
          </header>

          <div className="relative mx-4 space-y-5 text-center sm:mx-6 sm:space-y-6 md:mx-7 md:space-y-7">
            <PhotoDeck />

            <div
              className="font-goudy-italic space-y-3 px-1 text-center text-[0.75rem] leading-[1.62] sm:space-y-3.5 sm:px-2 sm:text-[0.8125rem] sm:leading-[1.65] md:space-y-4 md:text-[0.84375rem]"
              style={{ color: "var(--color-welcome-text)" }}
            >
              <p>
                Some love stories begin with a grand first meeting. Theirs began much earlier—long
                before they ever imagined they would spend their lives together.
              </p>
              <p>
                Bobby and Riza first met as Grade 4 classmates, then life took them in different
                directions. Years later, during their senior year in high school, fate brought them
                together. What started as a chance of reunion soon blossomed into a love that has
                only grown stronger with time and that is how everything had began.
              </p>
              <p>
                From childhood classmates to soulmates, they are grateful for every twist in their
                journey that led them to each other. Now, they are excited to begin their greatest
                adventure yet—forever together.
              </p>
            </div>

            <div className="space-y-4 pt-1 sm:space-y-5 sm:pt-2">
              <OrnamentalDivider compact />

              <footer className="space-y-2 px-1 pb-2 sm:space-y-2.5 sm:px-2 sm:pb-3">
                <p
                  className={`${aboveTheBeyond.className} text-[1.3rem] leading-none min-[400px]:text-[1.45rem] sm:text-[1.6rem] md:text-[1.8rem]`}
                  style={{
                    color: "var(--color-welcome-green)",
                    textShadow:
                      "0 1px 0 color-mix(in srgb, var(--color-welcome-bg) 90%, white)",
                  }}
                >
                  Childhood friends, forever in love
                </p>
                <p
                  className={`${cinzel.className} text-[0.6875rem] font-semibold tracking-[0.12em] sm:text-xs sm:tracking-[0.16em] md:text-sm md:tracking-[0.18em]`}
                  style={{ color: "var(--color-welcome-navy)" }}
                >
                  {groomName} &amp; {brideName}
                </p>
              </footer>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
