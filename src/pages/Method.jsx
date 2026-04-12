import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Player } from '@remotion/player'
import PillarReveal from '@/components/remotion/PillarReveal'
import VideoPlayer from '@/components/remotion/VideoPlayer'

/* ------------------------------------------------------------------
 * Motion presets (same vocabulary as Homepage).
 * ------------------------------------------------------------------ */
const ease = [0.22, 1, 0.36, 1]
const viewportOptions = { once: true, margin: '-80px' }

const sectionFadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOptions,
  transition: { duration: 0.55, ease },
}

/* ------------------------------------------------------------------
 * Six pillar data + video assignments per pillar.
 * ------------------------------------------------------------------ */
const pillars = [
  {
    number: '01',
    name: 'Vision Clarity',
    tension: 'Designers and clients rarely picture the same thing.',
    teaching:
      "The Red Truck is never the same truck twice. Bryan's red truck and the client's red truck look nothing alike. Vision alignment is not assumed. It is actively created through structured intake, question sequences, and visual reference alignment. The first job is alignment, not execution.",
    principle: 'The Red Truck is never the same truck twice.',
    video: '/video/designer-client.mp4',
  },
  {
    number: '02',
    name: 'Expectation Alignment',
    tension:
      'Unspoken expectations are the number one source of client conflict.',
    teaching:
      'Clients communicate in outcomes, not processes. They have assumptions about timeline, budget behavior, designer availability, revision rounds, and contractor coordination that they never say out loud. The work is to surface those expectations before the contract is signed, not after the first dispute.',
    principle: 'What clients do not say matters more than what they do.',
    video: '/video/detail.mp4',
  },
  {
    number: '03',
    name: 'Communication Leadership',
    tension:
      'Most designers are reactive. They respond to client direction instead of setting it.',
    teaching:
      'The designer must lead. Not manage. Not respond. Lead. Communication leadership means setting the cadence, owning the agenda, and delivering updates before clients ask for them. If your clients are emailing you to find out what is happening, you have already lost the lead.',
    principle: 'Communication is a design deliverable.',
    video: '/video/designer-client.mp4',
  },
  {
    number: '04',
    name: 'Purposeful Design Decisions',
    tension: 'Aesthetics without integration eventually fails.',
    teaching:
      'Every design decision must integrate four factors simultaneously: function (how the space is actually used), longevity (how it holds up in 10 years), budget reality (what it actually costs to build), and human lifestyle (the specific people who live there). Beautiful is not enough. Beautiful and buildable and livable and affordable is the standard.',
    principle: 'Designers shape lives, not just buildings.',
    video: '/video/detail.mp4',
  },
  {
    number: '05',
    name: 'Collaborative Authority',
    tension:
      'The designer either gives too much ground or holds too much. Neither works.',
    teaching:
      'Collaborative Authority is the balance between leading and listening. You are the expert in the room. That authority was earned over years of hard work and you do not apologize for it. But authority without collaboration is arrogance. You hold your ground on what matters, you concede when the client is right, and you always know the difference. That is not a personality trait. It is a skill you build.',
    principle: 'The difference between being liked and being trusted.',
    video: '/video/construction.mp4',
  },
  {
    number: '06',
    name: 'Long-Term Thinking',
    tension:
      'Designers are locked in the immediate, surviving the project in front of them instead of building something that compounds.',
    teaching:
      'Every project is a seed. The way you handle a difficult client, the detail you did not cut corners on, the conversation you had with integrity when it would have been easier to stay quiet, those things compound. Long-term thinking is not about ignoring the immediate. It is about making decisions today that your future self and your future firm will thank you for.',
    principle:
      'The designer who thinks long is the designer who builds something that lasts.',
    video: '/video/couple-home.mp4',
  },
]

export default function Method() {
  return (
    <>
      {/* ==============================================================
       * SECTION 1 - HERO
       * Video background: drafting.mp4
       * ============================================================== */}
      <section className="dark-surface dark-surface-hero relative overflow-hidden bg-charcoal -mt-20 pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-10">
        <VideoPlayer src="/video/drafting.mp4" overlayOpacity={0.75} />

        <div className="max-w-[900px] mx-auto relative" style={{ zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold">
              The Intentional Designer Method
            </div>
            <div className="h-px w-20 bg-roseGold mt-5" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease }}
            className="font-display font-medium text-linen text-[44px] md:text-[64px] leading-[1.08] mt-10 max-w-[760px]"
          >
            The Intentional Designer Method
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease }}
            className="font-display font-light italic text-stone text-[24px] md:text-[28px] leading-[1.45] mt-8 max-w-[760px]"
          >
            This is not a productivity system. It is a leadership
            philosophy for your projects and your business.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5, ease }}
            className="font-body font-light text-stone text-[17px] leading-[1.75] mt-8 max-w-[680px]"
          >
            Six pillars. Built from 20 plus years inside the chaos of
            residential design, structural engineering, and client work.
            Not theory from someone who coaches but does not practice.
          </motion.p>
        </div>
      </section>

      {/* ==============================================================
       * SECTION 2 - ORIGIN
       * Linen. No video. Two-column.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="bg-linen py-20 md:py-24"
      >
        <div className="max-w-[1000px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold mb-6">
              Where it came from
            </div>
            <h2 className="font-display font-medium text-charcoal text-[32px] md:text-[42px] leading-[1.1]">
              20 years in the work. Not in the theory.
            </h2>
          </div>

          <div className="md:pt-2">
            <p className="font-body font-light text-stone text-[17px] leading-[1.75]">
              Bryan Dutton has run Allegro Design Co., a multi-discipline
              architecture and engineering firm, for over 20 years. The
              six pillars of The Intentional Designer Method did not come
              from research. They came from projects that broke, clients
              who burned, and systems that failed. Then from fixing them.
              What you are reading here is what he actually uses.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 3 - SIX PILLARS, FULL DETAIL
       * Each pillar has its own video background cycling through clips.
       * ============================================================== */}
      {pillars.map((pillar, i) => (
        <motion.section
          key={pillar.number}
          {...sectionFadeIn}
          className="dark-surface relative overflow-hidden px-6 md:px-10 py-[100px]"
          style={{ backgroundColor: i % 2 === 0 ? '#0D0D0D' : '#1A1A1A' }}
        >
          <VideoPlayer src={pillar.video} overlayOpacity={0.82} />

          <div className="max-w-[960px] mx-auto relative" style={{ zIndex: 1 }}>
            <Player
              component={PillarReveal}
              inputProps={{
                number: pillar.number,
                name: pillar.name,
                tension: pillar.tension,
                teaching: pillar.teaching,
                keyPrinciple: pillar.principle,
              }}
              compositionWidth={960}
              compositionHeight={520}
              durationInFrames={150}
              fps={60}
              autoPlay
              loop={false}
              controls={false}
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
        </motion.section>
      ))}

      {/* ==============================================================
       * SECTION 4 - SIGNATURE PRINCIPLE
       * Linen. No video. Centered pull quote.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="bg-linen py-24 md:py-28 px-6 md:px-10"
      >
        <div className="max-w-[700px] mx-auto text-center">
          <blockquote className="font-display font-medium text-charcoal text-[28px] md:text-[36px] leading-[1.3]">
            Vision must align with budget reality before design begins.
          </blockquote>
          <div className="mt-8 font-body font-normal text-[12px] tracking-[0.25em] uppercase text-roseGold">
            The Intentional Designer Method
          </div>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 5 - PAGE CTA
       * Charcoal. No video. Centered.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="dark-surface bg-charcoal py-24 md:py-28 px-6 md:px-10"
      >
        <div className="max-w-[760px] mx-auto text-center">
          <h2 className="font-display font-medium text-linen text-[30px] md:text-[38px] leading-[1.2] mb-8">
            This is the methodology. The Inner Circle is where you use it.
          </h2>
          <p className="font-body font-light text-stone text-[17px] leading-[1.75] mb-10 max-w-[620px] mx-auto">
            The method works in theory. It works better with
            accountability, a cohort, and direct mentorship from someone
            who is still doing the work.
          </p>
          <Link
            to="/inner-circle"
            className="inline-block font-body font-medium text-sm tracking-[0.2em] uppercase bg-roseGold text-charcoal px-10 py-5 hover:bg-linen"
          >
            Apply to the Inner Circle &rarr;
          </Link>
        </div>
      </motion.section>
    </>
  )
}
