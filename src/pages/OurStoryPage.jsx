import { SectionLabel, DividerLine } from '../components/ui/index'

const values = [
  {
    icon: 'nature',
    title: '100% Natural',
    desc: 'We harvest our ingredients at their peak potency, ensuring no synthetic fillers or harmful chemicals touch your skin.',
    bg: 'bg-primary-container',
    iconColor: 'text-primary',
  },
  {
    icon: 'medical_services',
    title: 'Physician Formulated',
    desc: 'Every formula is meticulously balanced by Ayurvedic doctors and modern dermatologists for maximum safety and efficacy.',
    bg: 'bg-tertiary-container',
    iconColor: 'text-tertiary',
  },
  {
    icon: 'potted_plant',
    title: 'Cruelty-Free',
    desc: 'Our respect for nature extends to all living beings. We never test on animals and follow ethical sourcing practices.',
    bg: 'bg-surface-dim',
    iconColor: 'text-on-secondary-fixed-variant',
  },
]

const timeline = [
  {
    num: '01',
    phase: 'Discovery',
    bg: 'bg-primary-container',
    color: 'text-primary',
    title: 'Ethnobotanical Research',
    desc: 'Identifying rare Ayurvedic herbs mentioned in ancient scriptures for specific skin concerns.',
    icon: 'menu_book',
  },
  {
    num: '02',
    phase: 'Formulation',
    bg: 'bg-tertiary-container',
    color: 'text-tertiary',
    title: 'Synergistic Blending',
    desc: 'Cold-pressing oils and extracting bio-actives in our ISO-certified facilities to ensure purity.',
    icon: 'biotech',
  },
  {
    num: '03',
    phase: 'Perfection',
    bg: 'bg-surface-variant',
    color: 'text-on-surface-variant',
    title: 'The Ritual Experience',
    desc: 'Finalizing textures and natural aromatics to ensure each product provides a sensory sanctuary.',
    icon: 'auto_awesome',
  },
]

const certifications = [
  { icon: 'verified', label: 'ISO 9001 Certified' },
  { icon: 'public', label: 'Made in India' },
  { icon: 'cruelty_free', label: 'Cruelty Free' },
  { icon: 'recycling', label: '100% Recyclable' },
]

export default function OurStoryPage() {
  return (
    <div className="page-enter">
      {/* Hero */}
      <section className="relative min-h-[640px] flex items-center justify-center overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 botanical-dot-bg pointer-events-none opacity-50" />
        <div className="absolute -right-24 -top-24 opacity-8 pointer-events-none">
          <span className="material-symbols-outlined text-[380px] text-primary opacity-10">eco</span>
        </div>
        <div className="relative z-10 container-main text-center py-20">
          <SectionLabel>Ancestral Modernity</SectionLabel>
          <h1 className="font-display text-display-mobile md:text-display-lg text-on-surface mt-5 mb-7 max-w-4xl mx-auto">
            Rooted in Nature.
            <br />
            Crafted with Care.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Merging the timeless efficacy of Ayurveda with the precision of modern dermatology to reveal your skin's truest essence.
          </p>
        </div>
      </section>

      {/* Brand Origin */}
      <section className="py-20 container-main grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5] bg-surface-container relative">
          <img
            src="https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80"
            alt="Ayurvedic raw materials - sandalwood and herbs on linen"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 p-6 bg-surface/85 backdrop-blur-sm m-4 rounded-xl">
            <p className="font-display text-headline-md text-primary italic">
              "Twak" (Skin) + "Saar" (Essence)
            </p>
          </div>
        </div>
        <div className="space-y-5">
          <SectionLabel>The Name</SectionLabel>
          <h2 className="font-display text-headline-lg text-primary">The Meaning of TWAKSAAR</h2>
          <DividerLine />
          <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
            Derived from the Sanskrit words{' '}
            <strong className="text-secondary">Twak</strong> meaning skin and{' '}
            <strong className="text-secondary">Saar</strong> meaning essence or purity, TWAKSAAR was born from a desire to return to the fundamentals of beauty.
          </p>
          <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
            Our journey began in the heritage laboratories of India, where ancient texts were re-interpreted through the lens of modern clinical science. We believe that skincare is not just a routine, but a sacred ritual of self-preservation. By isolating the most potent bioactive components of botanical extracts, we deliver results that are both immediate and enduring.
          </p>
          <div className="pt-5 grid grid-cols-2 gap-6 border-t border-outline-variant/30">
            <div>
              <p className="font-body text-label-lg text-primary uppercase tracking-widest">Made in</p>
              <p className="font-display text-headline-md mt-1">India</p>
            </div>
            <div>
              <p className="font-body text-label-lg text-primary uppercase tracking-widest">Standard</p>
              <p className="font-display text-headline-md mt-1">ISO 9001</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-surface-container py-20">
        <div className="container-main">
          <div className="text-center mb-14">
            <SectionLabel>Foundation</SectionLabel>
            <h2 className="font-display text-headline-lg text-on-surface mt-3 mb-3">Our Core Values</h2>
            <p className="font-body text-body-md text-on-surface-variant">The pillars that define every bottle we produce.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon, title, desc, bg, iconColor }) => (
              <div
                key={title}
                className="bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant/20 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-full ${bg} flex items-center justify-center mb-5`}>
                  <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
                </div>
                <h3 className="font-display text-headline-md text-primary mb-3">{title}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-20 container-main overflow-hidden">
        <h2 className="font-display text-headline-lg text-center text-primary mb-20">
          From Idea to Bottle
        </h2>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-outline-variant md:-translate-x-1/2" />

          {timeline.map(({ num, phase, bg, color, title, desc, icon }, i) => {
            const isRight = i % 2 === 0
            return (
              <div
                key={num}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-center ${i < timeline.length - 1 ? '' : ''}`}
              >
                {isRight ? (
                  <>
                    <div className="md:text-right pl-10 md:pl-0">
                      <div className={`${bg} inline-block px-3 py-1 rounded-full font-body text-label-lg ${color} mb-3`}>
                        {num}. {phase}
                      </div>
                      <h4 className="font-display text-headline-md text-on-surface mb-2">{title}</h4>
                      <p className="font-body text-body-md text-on-surface-variant">{desc}</p>
                    </div>
                    <div className="hidden md:flex justify-start pl-12">
                      <div className="w-64 h-48 rounded-xl bg-surface-container border border-outline-variant/20 flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-outline text-6xl">{icon}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="hidden md:flex justify-end pr-12">
                      <div className="w-64 h-48 rounded-xl bg-surface-container border border-outline-variant/20 flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-outline text-6xl">{icon}</span>
                      </div>
                    </div>
                    <div className="pl-10 md:pl-12">
                      <div className={`${bg} inline-block px-3 py-1 rounded-full font-body text-label-lg ${color} mb-3`}>
                        {num}. {phase}
                      </div>
                      <h4 className="font-display text-headline-md text-on-surface mb-2">{title}</h4>
                      <p className="font-body text-body-md text-on-surface-variant">{desc}</p>
                    </div>
                  </>
                )}
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-tertiary rounded-full md:-translate-x-1/2 border-4 border-background box-content top-3" />
              </div>
            )
          })}
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-surface py-8 border-y border-outline-variant/30">
        <div className="container-main flex flex-wrap justify-center items-center gap-10 opacity-60 hover:opacity-100 hover:grayscale-0 grayscale transition-all duration-500">
          {certifications.map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="material-symbols-outlined text-4xl text-primary">{icon}</span>
              <span className="font-body text-label-lg text-on-surface">{label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
