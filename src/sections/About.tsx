import { motion } from 'framer-motion'

const skills = [
  'OutSystems 11 (Reactive Web)',
  'Data modelling & SQL',
  'React / TypeScript',
  'HTML / CSS / JavaScript',
  'Supabase / PostgreSQL',
  'REST APIs (Python / FastAPI)',
  'Git / GitHub',
  'Monitoring & incident analysis (Datadog)',
]

export function About() {
  return (
    <section
      id="about"
      className="px-8 md:px-12 py-28 bg-surface border-t border-b border-white/[0.07]"
    >
      <p className="font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-20 flex items-center gap-4 after:content-[''] after:h-px after:bg-white/[0.07] after:w-20">
        About
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 md:gap-28 items-start">
        {/* Text */}
        <div>
          <h2 className="text-[clamp(28px,3.5vw,48px)] font-bold tracking-[-0.02em] leading-[1.2] mb-12">
            From keeping a payments platform running to{' '}
            <em className="not-italic text-accent">building the apps.</em>
          </h2>
          <p className="font-mono text-[13px] text-muted leading-[2]">
            I'm <span className="text-white">Rui Passos</span>, a junior
            developer based in <span className="text-white">Lisbon</span>,
            moving from IT operations into development, with a focus on{' '}
            <span className="text-white">OutSystems</span> and web.
            <br />
            <br />
            I did a 7-month OutSystems bootcamp at Trusted School and hold the{' '}
            <span className="text-white">Associate Developer (O11)</span>{' '}
            certification. I'm now building SurfSchool, a booking app in
            OutSystems 11, to practise data modelling, business rules and
            integrations properly.
            <br />
            <br />
            Until September 2026 I was a{' '}
            <span className="text-white">NOC Analyst at Trustly</span>, an open
            banking fintech, monitoring APIs and transaction flows and
            investigating incidents with SQL and Datadog. That taught me to
            read logs, follow runbooks and document what I find.
            <br />
            <br />
            Looking for my first developer role in a team where I can learn
            and contribute. Hybrid or remote, Greater Lisbon.
          </p>
        </div>

        {/* Skills */}
        <div>
          {skills.map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="py-4 border-b border-white/[0.07]"
            >
              <span className="font-mono text-[11px] text-muted tracking-widest uppercase">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
