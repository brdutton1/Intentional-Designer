import { useState } from 'react'
import { motion } from 'framer-motion'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import VideoPlayer from '@/components/remotion/VideoPlayer'

/* ------------------------------------------------------------------
 * Motion presets (same vocabulary as Homepage / Method)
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
 * Offer details and select options
 * ------------------------------------------------------------------ */
const offerDetails = [
  { label: 'Format', value: 'Cohort-based. The group moves together.' },
  { label: 'Call cadence', value: 'Biweekly live calls.' },
  { label: 'Cohort length', value: '6 months.' },
  { label: 'Minimum commitment', value: '12 months (two cohorts).' },
  { label: 'Cohort size', value: '8 to 12 members maximum.' },
  { label: 'Investment', value: '$750 to $1,000 per month.' },
  { label: 'Access', value: 'Direct access to Bryan Dutton.' },
  {
    label: 'Why 12 months',
    value:
      'Cohort 1 installs the framework. Cohort 2 is where it compounds.',
  },
]

const roleOptions = [
  'Architect',
  'Residential Designer',
  'Interior Designer',
  'Engineer',
  'Builder',
  'Firm Owner',
  'Other',
]

const yearsOptions = ['Under 3', '3 to 7', '8 to 15', '15 plus']

/* ------------------------------------------------------------------
 * Shared classNames for the dark form treatment.
 * Black background, 70% rose-gold border that brightens to 100% on
 * focus. No ring offset. Placeholder text dimmer than value text.
 * ------------------------------------------------------------------ */
const fieldBase =
  'bg-black border-roseGold/70 text-linen placeholder:text-stone/60 focus:border-roseGold focus-visible:ring-1 focus-visible:ring-roseGold focus-visible:ring-offset-0'

const labelBase =
  'block font-body font-normal text-[13px] tracking-[0.25em] uppercase text-roseGold mb-3'

export default function InnerCircle() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    firmName: '',
    role: '',
    yearsInPractice: '',
    challenge: '',
    outcome: '',
    source: '',
  })

  const onChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const onSelect = (field) => (value) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  /* ----------------------------------------------------------------
   * TODO: wire form to backend (Formspree or similar).
   * V1 uses a mailto fallback so Bryan receives the submission in
   * his inbox. Replace the address below before launch.
   * ---------------------------------------------------------------- */
  const handleSubmit = (e) => {
    e.preventDefault()

    // Defensive validation for the Radix Select fields since they do
    // not participate in native HTML form validation by default.
    if (!form.role || !form.yearsInPractice) {
      window.alert(
        'Please select your role and years in practice before submitting.',
      )
      return
    }

    const subject = `Inner Circle Application - ${form.fullName}`
    const body = [
      `Full Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Business or Firm: ${form.firmName}`,
      `Role: ${form.role}`,
      `Years in Practice: ${form.yearsInPractice}`,
      '',
      'Biggest Challenge:',
      form.challenge,
      '',
      'What Would Change:',
      form.outcome,
      '',
      `How they found TID: ${form.source || 'Not provided'}`,
    ].join('\n')

    const mailtoUrl = `mailto:apply@theintentionaldesigner.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
  }

  const scrollToForm = (e) => {
    e.preventDefault()
    document.getElementById('apply-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <>
      {/* ==============================================================
       * SECTION 1 - HERO
       * Charcoal. Label, H1 fades up on load, italic Cormorant subhead.
       * No CTA. The whole page is the CTA.
       * ============================================================== */}
      <section className="dark-surface dark-surface-hero relative overflow-hidden bg-charcoal -mt-20 pt-32 md:pt-40 pb-20 md:pb-24 px-6 md:px-10">
        <VideoPlayer src="/video/family-home.mp4" overlayOpacity={0.74} />

        <div className="max-w-[900px] mx-auto relative" style={{ zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <div className="font-body font-normal text-[11px] tracking-[0.25em] uppercase text-roseGold">
              The Inner Circle
            </div>
            <div className="h-px w-20 bg-roseGold mt-5" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease }}
            className="font-display font-medium text-linen text-[44px] md:text-[64px] leading-[1.08] mt-10 max-w-[760px]"
          >
            Apply to the Inner Circle
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease }}
            className="font-display font-light italic text-stone text-[22px] md:text-[26px] leading-[1.45] mt-8 max-w-[720px]"
          >
            This is not for everyone. It is for the architect, designer,
            or firm owner who is done with chaos and ready to lead with
            intention.
          </motion.p>
        </div>
      </section>

      {/* ==============================================================
       * SECTION 2 - WHO THIS IS FOR
       * Linen. Single column letter. Four paragraphs.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="relative overflow-hidden bg-charcoal py-20 md:py-24 px-6 md:px-10"
      >
        <VideoPlayer src="/video/couple-home.mp4" overlayOpacity={0.82} />

        <div className="max-w-[680px] mx-auto relative" style={{ zIndex: 1 }}>
          <h2 className="font-display font-medium text-linen text-[34px] md:text-[42px] leading-[1.1] mb-10 md:mb-14">
            Who this is for.
          </h2>
          <div className="space-y-8 font-body font-light text-stone text-[18px] leading-[1.9]">
            <p>
              You are a creative professional in the design and build
              space. An architect, residential designer, engineer,
              interior designer, or builder. You are talented. Your
              clients respect your work. But your business is not where
              you want it to be.
            </p>
            <p>
              You are tired of undercharging, overdelivering, and
              wondering why the work that should be fulfilling feels
              like survival. You have great instincts but no system.
              Great creativity but no infrastructure.
            </p>
            <p>
              You are ready to stop figuring it out alone. You want
              direct mentorship from someone who has built what you are
              trying to build, not theory from someone who teaches but
              does not practice.
            </p>
            <p>
              You are willing to do the work. Not just consume content.
              Implement. Lead. Transform.
            </p>
          </div>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 3 - OFFER DETAILS
       * Charcoal. Two-column detail list. No table lines.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="dark-surface bg-charcoal py-20 md:py-24 px-6 md:px-10"
      >
        <div className="max-w-[960px] mx-auto">
          <h2 className="font-display font-medium text-linen text-[30px] md:text-[36px] leading-[1.15] mb-12 md:mb-14">
            What you are joining.
          </h2>

          <dl className="grid gap-y-7 md:gap-y-6 md:grid-cols-[220px_1fr] md:gap-x-12">
            {offerDetails.map((item) => (
              <div key={item.label} className="contents">
                <dt className="font-body font-normal text-[12px] tracking-[0.25em] uppercase text-roseGold md:pt-1">
                  {item.label}
                </dt>
                <dd className="font-body font-light text-linen text-[17px] leading-[1.7] mb-1 md:mb-0">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 4 - APPLICATION FORM
       * #1A1A1A background. Form max-width 680px centered.
       * Uses shadcn Input / Textarea / Select with dark-form overrides.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        id="apply-form"
        className="dark-surface bg-[#1A1A1A] py-20 md:py-24 px-6 md:px-10 scroll-mt-20"
      >
        <div className="max-w-[680px] mx-auto">
          <h2 className="font-display font-medium text-linen text-[34px] md:text-[42px] leading-[1.15] mb-10 md:mb-14">
            Apply now.
          </h2>

          <form onSubmit={handleSubmit} className="space-y-7" noValidate={false}>
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className={labelBase}>
                Full Name
              </label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={form.fullName}
                onChange={onChange('fullName')}
                className={fieldBase}
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className={labelBase}>
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={onChange('email')}
                className={fieldBase}
              />
            </div>

            {/* Firm */}
            <div>
              <label htmlFor="firmName" className={labelBase}>
                Business or Firm Name
              </label>
              <Input
                id="firmName"
                name="firmName"
                type="text"
                required
                value={form.firmName}
                onChange={onChange('firmName')}
                className={fieldBase}
              />
            </div>

            {/* Role (Select) */}
            <div>
              <label htmlFor="role" className={labelBase}>
                Your Role
              </label>
              <Select
                name="role"
                required
                value={form.role}
                onValueChange={onSelect('role')}
              >
                <SelectTrigger
                  id="role"
                  className="bg-black border-roseGold/70 text-linen data-[placeholder]:text-stone/60 focus:border-roseGold focus-visible:ring-1 focus-visible:ring-roseGold focus-visible:ring-offset-0"
                >
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent className="bg-black border-roseGold/70 text-linen">
                  {roleOptions.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="text-linen focus:bg-roseGold focus:text-charcoal"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Years in practice (Select) */}
            <div>
              <label htmlFor="yearsInPractice" className={labelBase}>
                Years in practice
              </label>
              <Select
                name="yearsInPractice"
                required
                value={form.yearsInPractice}
                onValueChange={onSelect('yearsInPractice')}
              >
                <SelectTrigger
                  id="yearsInPractice"
                  className="bg-black border-roseGold/70 text-linen data-[placeholder]:text-stone/60 focus:border-roseGold focus-visible:ring-1 focus-visible:ring-roseGold focus-visible:ring-offset-0"
                >
                  <SelectValue placeholder="Select years in practice" />
                </SelectTrigger>
                <SelectContent className="bg-black border-roseGold/70 text-linen">
                  {yearsOptions.map((option) => (
                    <SelectItem
                      key={option}
                      value={option}
                      className="text-linen focus:bg-roseGold focus:text-charcoal"
                    >
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Challenge */}
            <div>
              <label htmlFor="challenge" className={labelBase}>
                Describe your biggest challenge right now
              </label>
              <Textarea
                id="challenge"
                name="challenge"
                rows={4}
                required
                value={form.challenge}
                onChange={onChange('challenge')}
                className={fieldBase}
              />
            </div>

            {/* Outcome */}
            <div>
              <label htmlFor="outcome" className={labelBase}>
                What would change if this was solved?
              </label>
              <Textarea
                id="outcome"
                name="outcome"
                rows={4}
                required
                value={form.outcome}
                onChange={onChange('outcome')}
                className={fieldBase}
              />
            </div>

            {/* Source (optional) */}
            <div>
              <label htmlFor="source" className={labelBase}>
                How did you find The Intentional Designer?
              </label>
              <Input
                id="source"
                name="source"
                type="text"
                value={form.source}
                onChange={onChange('source')}
                className={fieldBase}
              />
            </div>

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full bg-roseGold text-charcoal font-body font-medium text-[16px] px-6 py-5 hover:bg-linen"
              >
                Submit My Application
              </button>
              <p className="mt-5 text-center font-body font-light text-stone text-[12px] leading-relaxed">
                Applications are reviewed personally by Bryan. You will
                hear back within 3 business days.
              </p>
            </div>
          </form>
        </div>
      </motion.section>

      {/* ==============================================================
       * SECTION 5 - CLOSING STATEMENT
       * Charcoal. Centered italic Cormorant with a scroll-up link
       * back to the application form.
       * ============================================================== */}
      <motion.section
        {...sectionFadeIn}
        className="dark-surface bg-charcoal py-24 md:py-28 px-6 md:px-10"
      >
        <div className="max-w-[600px] mx-auto text-center">
          <p className="font-display font-light italic text-stone text-[22px] leading-[1.6]">
            If you have read this far, you already know whether this is
            for you. The designers who thrive in the Inner Circle do not
            come looking for theory. They come ready to implement.
            Applications are open. The next cohort is limited to 12.
          </p>
          <a
            href="#apply-form"
            onClick={scrollToForm}
            className="inline-block mt-10 font-body font-medium text-sm tracking-[0.25em] uppercase text-roseGold hover:text-linen"
          >
            Submit My Application &rarr;
          </a>
        </div>
      </motion.section>
    </>
  )
}
