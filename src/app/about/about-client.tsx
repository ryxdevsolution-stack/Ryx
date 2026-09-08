"use client"

import dynamic from "next/dynamic"
import { motion } from "framer-motion"
import { Target, Heart, Rocket, Users, MessageSquare, Shield, Zap, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/ryx/navbar"
import { SectionLabel } from "@/components/ryx/section-label"
import { ScriptText } from "@/components/ryx/script-text"
import { PillButton } from "@/components/ryx/pill-button"
import { SITE_CONFIG } from "@/lib/site-config"
import { EASE_STANDARD } from "@/components/ryx/motion"
import { HexagonBackground } from "@/components/ui/hexagon-background"

const ContactCTASection = dynamic(
  () => import("@/components/ryx/sections/contact-cta").then((m) => ({ default: m.ContactCTASection })),
  { loading: () => <div className="min-h-[50vh] bg-ig-dark" /> }
)
const Footer = dynamic(
  () => import("@/components/ryx/sections/footer").then((m) => ({ default: m.Footer })),
  { loading: () => <div className="min-h-[40vh] bg-ig-dark" /> }
)

const isSoloTeam = SITE_CONFIG.team.length === 1

const VALUES = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We pick tools for how well they fit the problem, not how new they are — and we tell you why we chose them.",
  },
  {
    icon: Heart,
    title: "Client Success",
    description: "Your success is our priority. We go above and beyond to exceed expectations at every step.",
  },
  {
    icon: Zap,
    title: "Agile Delivery",
    description: "Short build cycles, so you see working software early and can change direction before it gets expensive.",
  },
] as const

const WHY_US = [
  {
    icon: Users,
    title: "Direct Developer Access",
    description: "We're not a 500-person agency. When you work with us, you work directly with the developers who build your product.",
  },
  {
    icon: Shield,
    title: "We Use Our Own Software",
    description: "We use our own software daily — Valoryx is built because we needed it first. That's how you know it works.",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Support",
    description: "Based in Coimbatore, available on WhatsApp. No ticket systems, no waiting 48 hours for a reply.",
  },
] as const

const VIEWPORT = { once: true, margin: "-80px" } as const

function fadeUpCard(i: number) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: { duration: 0.55, delay: i * 0.08, ease: EASE_STANDARD },
  } as const
}

export default function AboutClient() {
  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero — ig-section-dark ── */}
        <section className="ig-section-dark relative overflow-hidden min-h-screen flex items-center" data-no-ribbon>
          <HexagonBackground
            hexagonSize={52}
            glowColor="rgba(34, 211, 238, 0.5)"
            borderColor="rgba(255,255,255,0.06)"
          />
          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 pointer-events-none">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              <div className="flex-1 max-w-2xl">
                <SectionLabel text="Our story" variant="dark" className="mb-6" />
                <motion.h1
                  className="ig-heading-1 text-white mb-6"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE_STANDARD }}
                >
                  We build digital products that{" "}
                  <ScriptText>Matter</ScriptText>
                </motion.h1>
                <motion.p
                  className="text-ig-text-light-muted text-base sm:text-lg mb-10 max-w-xl leading-relaxed"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE_STANDARD }}
                >
                  Founded in 2025, Coimbatore, India. We build billing software,
                  websites, full-stack web applications, and business websites for companies locally and globally.
                </motion.p>
                <motion.div
                  className="pointer-events-auto"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.3, ease: EASE_STANDARD }}
                >
                  <PillButton label="Start a project" href="/contact" variant="dark" size="md" />
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* ── Stats — ig-section-white ── */}
        <section className="ig-section-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
              {SITE_CONFIG.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  {...fadeUpCard(i)}
                  className="ig-card-light p-6 md:p-8 flex flex-col items-center text-center"
                >
                  <span className="text-4xl font-bold text-black mb-1">{stat.value}</span>
                  <span className="text-sm text-neutral-500">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Mission & Vision — ig-section-light ── */}
        <section className="ig-section-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <SectionLabel text="What drives us" variant="light" className="mb-6" />
            <motion.h2
              className="ig-heading-2 mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE_STANDARD }}
            >
              Mission &amp; <ScriptText>Vision</ScriptText>
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div className="ig-card-light p-8 md:p-10" {...fadeUpCard(0)}>
                <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center mb-6">
                  <Target size={18} />
                </div>
                <h3 className="ig-heading-4 mb-3">Our Mission</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  To build software that solves real business problems — not just demos.
                  Valoryx exists because shopkeepers needed billing that survives a dropped
                  connection. Acadrix exists because schools were running attendance on paper.
                  Garment OS exists because factory floors were tracking production in Excel.
                  We build what businesses actually use.
                </p>
              </motion.div>

              <motion.div className="ig-card-light p-8 md:p-10" {...fadeUpCard(1)}>
                <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center mb-6">
                  <Rocket size={18} />
                </div>
                <h3 className="ig-heading-4 mb-3">Our Vision</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  To become the go-to software partner for small and medium businesses
                  in India. Every business owner deserves production-grade
                  tools at a price they can afford.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Team — ig-section-dark ── */}
        <section className="ig-section-dark relative">
          <div className="absolute inset-0 ig-texture-dark" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <SectionLabel text="The people" variant="dark" className="mb-6" />
            <motion.h2
              className="ig-heading-2 text-white mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE_STANDARD }}
            >
              Meet the <ScriptText>Team</ScriptText>
            </motion.h2>

            {isSoloTeam ? (
              /* Full-width founder band — no card chrome. Bio is capped at
                 max-w-2xl so the measure stays inside the readable 60-75
                 character range on wide screens. */
              SITE_CONFIG.team.map((member) => {
                const portfolio = "portfolio" in member ? member.portfolio : null
                return (
                  <motion.div
                    key={member.name}
                    className="border-t border-ig-white-10 pt-10 sm:pt-12"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{ duration: 0.6, ease: EASE_STANDARD }}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start gap-8 sm:gap-12">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full bg-ig-white-10 flex items-center justify-center text-3xl sm:text-4xl font-bold text-white select-none">
                        {member.name.charAt(0)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                          {member.name}
                        </h3>
                        <p className="text-sm text-ig-green mt-1.5">{member.role}</p>
                        <p className="mt-5 text-base text-ig-text-light-muted leading-relaxed max-w-2xl">
                          {member.bio}
                        </p>

                        {portfolio && (
                          <a
                            href={portfolio}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${member.name}'s portfolio (opens in a new tab)`}
                            className="mt-6 inline-flex items-center gap-2 min-h-[44px] py-2 text-sm font-medium text-ig-green hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ig-green rounded"
                          >
                            View Portfolio
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )
              })
            ) : (
              <div className="grid sm:grid-cols-3 gap-6">
                {SITE_CONFIG.team.map((member, i) => (
                  <motion.div key={member.name} className="ig-card-dark p-6" {...fadeUpCard(i)}>
                    <div className="w-16 h-16 rounded-full bg-ig-white-10 flex items-center justify-center text-2xl font-bold text-white mb-5 select-none">
                      {member.name.charAt(0)}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                    <p className="text-xs text-ig-green mt-0.5 mb-3">{member.role}</p>
                    <p className="text-sm text-ig-text-light-muted leading-relaxed">{member.bio}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ── Core Values — ig-section-white ── */}
        <section className="ig-section-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <SectionLabel text="What we stand for" variant="light" className="mb-6" />
            <motion.h2
              className="ig-heading-2 mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE_STANDARD }}
            >
              Our Core <ScriptText>Values</ScriptText>
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6">
              {VALUES.map((value, i) => (
                <motion.div key={value.title} className="ig-card-light p-8" {...fadeUpCard(i)}>
                  <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center mb-6">
                    <value.icon size={18} />
                  </div>
                  <h3 className="ig-heading-4 mb-2">{value.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Why Choose Us — ig-section-light ── */}
        <section className="ig-section-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
            <SectionLabel text="Why us" variant="light" className="mb-6" />
            <motion.h2
              className="ig-heading-2 mb-14"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE_STANDARD }}
            >
              Why Businesses <ScriptText>Choose Us</ScriptText>
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6">
              {WHY_US.map((item, i) => (
                <motion.div key={item.title} className="ig-card-light p-8" {...fadeUpCard(i)}>
                  <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center mb-6">
                    <item.icon size={18} />
                  </div>
                  <h3 className="ig-heading-4 mb-2">{item.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTASection />
      </main>
      <Footer />
    </>
  )
}
