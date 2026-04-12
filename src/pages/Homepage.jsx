import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/* ------------------------------------------------------------------
 * Motion presets
 * Kept under 0.6s to stay fast and confident per Chunk 2 animation
 * rules. Custom cubic bezier (easeOutExpo-ish) for a calm finish.
 * ------------------------------------------------------------------ */
const ease = [0.22, 1, 0.36, 1]

const viewportOptions = { once: true, margin: '-80px' }

const sectionFadeIn = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: viewportOptions,
  transition: { duration: 0.55, ease },
}

const heroContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.15,
    },
  },
}

const heroLine = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease },
  },
}

const pillarCard = {
  hidden: { opacity: 0, y: 22 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease, delay: i * 0.08 },
  }),
}

/* ------------------------------------------------------------------
 * Pillar data
 * ------------------------------------------------------------------ */
const pillars = [
  {
    number: '01',
    name: 'Vision Clarity',
    body: 'Designers and clients rarely picture the same thing. The first job is alignment, not execution.',
  },
  {
    number: '02',
    name: 'Expectation Alignment',
    body: 'Unspoken expectations destroy projects. Surface them before work begins.',
  },
  {
    number: '03',
    name: 'Communication Leadership',
    body: 'The designer leads the conversation. Not the client, not the contractor.',
  },
  {
    number: '04',
    name: 'Purposeful Design Decisions',
    body: 'Every decision must integrate function, longevity, budget reality, and human lifestyle.',
  },
  {
    number: '05',
    name: 'Collaborative Authority',
    body: 'Earned authority balanced with genuine collaboration. The difference between being liked and being trusted.',
  },
  {
    number: '06',
    name: 'Long-Term Thinking',
    body: 'Every project is a seed. The way you handle it today is what your future firm is built on.',
  },
]

export default function Homepage() {
  return (
    <>
      {/* ==============================================================
       * SECTION 1 - HERO
       * Full viewport height. Charcoal background. Centered content.
       * ============================================================== */}
      <section className="dark-surface dark-surface-hero min-h-screen bg-charcoal flex items-center justify-center px-6 md:px-10 -mt-20 pt-20">
        <div className="w-full max-w-[900px] mx-auto text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold">
              For architects, designers, engineers, and firm owners
            </div>
            <div className="h-px w-20 bg-roseGold mx-auto mt-5" />
          </motion.div>

          {/* H1 */}
          <motion.h1
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="font-display font-light text-linen text-[48px] md:text-[72px] leading-[1.05] tracking-tight mt-10"
          >
            <motion.span variants={heroLine} className="block">
              Design with purpose.
            </motion.span>
            <motion.span variants={heroLine} className="block">
              Lead with clarity.
            </motion.span>
            <motion.span variants={heroLine} className="block">
              Build what matters.
            </motion.span>
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.25, ease }}
            className="font-body font-light text-stone text-[18px] leading-[1.7] mt-10 max-w-[680px] mx-auto"
          >
            You didn&apos;t become a designer to spend your days managing
            chaos. The Intentional Designer is the thread back to why you
            started, and the system that keeps you there.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.45, ease }}
            className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10"
          >
            <Link
              to="/method"
              className="font-body font-medium text-xs tracking-[0.25em] uppercase text-roseGold border border-roseGold px-8 py-4 hover:bg-roseGold hover:text-charcoal"
            >
              Explore the Method &rarr;
            </Link>
            <Link
              to="/inner-circle"
              className="font-body font-light text-sm tracking-wide text-stone hover:text-roseGold"
            >
              Apply to the Inner Circle
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==============================================================
       * SECTION 2 - PROBLEM STATEMENT
       * Linen background. Two-column desktop (headline / body).
       * Thin vertical rose-gold rule between columns on desktop.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="bg-linen py-20 md:py-[80px]"
      >
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-20 relative">
          {/* Desktop vertical rule */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-roseGold/60 -translate-x-1/2"
          />

          <h2 className="font-display font-medium text-charcoal text-[40px] md:text-[48px] leading-[1.1]">
            You haven&apos;t peaked. You&apos;ve lost the thread.
          </h2>

          <div className="md:pl-8 space-y-5 font-body font-light text-stone text-[17px] leading-[1.75]">
            <p>
              Somewhere between client intake, scope creep, team chaos,
              and undercharging, the calling got buried under the noise.
              You&apos;re still talented. Your clients still respect the
              work. But the business is running you instead of the other
              way around.
            </p>
            <p>
              That&apos;s not a talent problem. That&apos;s a systems
              problem. And it&apos;s fixable.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 3 - SIX PILLARS OVERVIEW
       * Charcoal background. Section label + H2, then 3/2/1 card grid.
       * ============================================================== */}
      <section className="dark-surface bg-charcoal py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOptions}
            transition={{ duration: 0.55, ease }}
            className="text-center mb-16"
          >
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold mb-6">
              The Intentional Designer Method&trade;
            </div>
            <h2 className="font-display font-medium text-linen text-[32px] md:text-[42px] leading-[1.15] max-w-3xl mx-auto">
              Six pillars. One methodology. Built from 20 years inside
              the work.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {pillars.map((pillar, i) => (
              <motion.article
                key={pillar.number}
                custom={i}
                variants={pillarCard}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOptions}
                className="bg-[#1A1A1A] border-t-2 border-t-roseGold/70 p-8 md:p-10 hover:border-t-roseGold hover:-translate-y-1"
                style={{ transition: 'transform 0.3s ease, border-color 0.3s ease' }}
              >
                <div className="font-body font-normal text-xs tracking-[0.25em] uppercase text-roseGold mb-5">
                  {pillar.number}
                </div>
                <h3 className="font-display font-medium text-linen text-[22px] leading-[1.2] mb-4">
                  {pillar.name}
                </h3>
                <p className="font-body font-light text-stone text-sm leading-[1.7]">
                  {pillar.body}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewportOptions}
            transition={{ duration: 0.55, ease, delay: 0.15 }}
            className="text-center mt-16"
          >
            <Link
              to="/method"
              className="font-body font-medium text-xs tracking-[0.25em] uppercase text-roseGold hover:text-linen"
            >
              See the full method &rarr;
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ==============================================================
       * SECTION 4 - CREDIBILITY BAR
       * Linen background. Single centered line, rose-gold dot separators.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="bg-linen py-10 border-y border-roseGold/30"
      >
        <div className="max-w-[1200px] mx-auto px-6 md:px-10">
          <p className="font-body font-light text-stone text-[13px] tracking-[0.08em] text-center leading-[1.9]">
            <span>20+ Years in AEC</span>
            <span className="text-roseGold mx-3 md:mx-4">·</span>
            <span>Multi-Discipline Design Firm</span>
            <span className="text-roseGold mx-3 md:mx-4">·</span>
            <span>Architecture, Engineering &amp; Interior Design</span>
            <span className="text-roseGold mx-3 md:mx-4">·</span>
            <span>Allegro Design Co.</span>
            <span className="text-roseGold mx-3 md:mx-4">·</span>
            <span>Built from real projects, real clients, real chaos</span>
          </p>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 5 - BRAND STATEMENT
       * Charcoal background. Centered italic pull quote with a rose-
       * gold left rule and attribution line.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="dark-surface bg-charcoal py-24 md:py-28"
      >
        <div className="max-w-[760px] mx-auto px-6 md:px-10">
          <blockquote className="font-display font-light italic text-linen text-[22px] md:text-[26px] leading-[1.6] border-l-2 border-roseGold pl-8">
            I&apos;m Bryan Dutton. Designer, builder, architect. 20 years
            in AEC with mud on my boots and a calling I didn&apos;t
            manufacture. The Intentional Designer isn&apos;t a methodology
            I built from a mountaintop. It&apos;s what I&apos;ve lived,
            am living, and will keep living. It&apos;s for the designer
            who still has the calling but has lost sight of themselves
            inside the work. I haven&apos;t peaked. I&apos;m with you.
          </blockquote>

          <p className="mt-8 pl-8 font-body font-light text-stone text-sm tracking-wide leading-relaxed">
            Bryan Dutton
            <span className="text-roseGold mx-3">·</span>
            Founder, The Intentional Designer&trade;
            <span className="text-roseGold mx-3">·</span>
            Principal, Allegro Design Co.
          </p>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 6 - INNER CIRCLE CTA
       * Linen background. Two-column: left copy, right dark card CTA.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="bg-linen py-24 md:py-28"
      >
        <div className="max-w-[960px] mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold mb-5">
              The Inner Circle&trade;
            </div>
            <h2 className="font-display font-medium text-charcoal text-[30px] md:text-[38px] leading-[1.15] mb-7">
              Direct mentorship. Real frameworks. Six months minimum.
            </h2>
            <p className="font-body font-light text-stone text-[16px] leading-[1.75]">
              The Inner Circle is where principals, architects, and
              creative leaders learn to build the clarity, systems, and
              leadership their firms actually need. Not someday. Now. 8
              to 12 members. Biweekly live calls. Direct access to Bryan.
              12-month minimum commitment.
            </p>
          </div>

          {/* Right: dark card */}
          <div className="bg-[#1A1A1A] border border-roseGold p-8 md:p-10">
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold mb-3">
              Investment
            </div>
            <div className="font-display font-light text-linen text-[30px] md:text-[34px] leading-none mb-8">
              $750&ndash;$1,000
              <span className="text-stone text-[18px] font-body font-light tracking-wide ml-2">
                /month
              </span>
            </div>

            <Link
              to="/inner-circle"
              className="block font-body font-medium text-sm tracking-[0.2em] uppercase bg-roseGold text-charcoal px-6 py-5 text-center hover:bg-linen"
            >
              Apply for the Inner Circle &rarr;
            </Link>

            <p className="mt-5 font-body font-light text-stone text-xs text-center tracking-wide">
              Applications reviewed personally by Bryan.
            </p>
          </div>
        </div>
      </motion.section>
    </>
  )
}
