import { motion } from 'framer-motion'

const jobs = [
  {
    role: 'NOC Analyst',
    org: 'Trustly · open banking fintech · Lisbon',
    period: '09/2024 – 09/2026',
    text: 'Monitoring of APIs and transaction flows on a regulated payments platform. Incident analysis with SQL and Datadog, escalation to engineering, runbooks and incident documentation.',
  },
  {
    role: 'Table Games Dealer',
    org: 'Casino Lisboa',
    period: '09/2016 – 08/2024',
    text: 'Regulated, procedure-driven work with cash handling and zero tolerance for errors. Took unpaid leave in 2023–2024 to do the OutSystems bootcamp.',
  },
  {
    role: 'Slot Machine Cashier',
    org: 'Casino Lisboa',
    period: '2006 – 08/2016',
    text: 'Cash operations and customer service.',
  },
]

const training = [
  { name: 'OutSystems Developer bootcamp (7 months)', org: 'Trusted School', date: '03/2024' },
  { name: 'OutSystems course (3 months)', org: 'Miles in the Sky', date: '2024' },
]

const certifications = [
  { name: 'Associate Developer (O11)', org: 'OutSystems', date: '02/2024' },
  {
    name: 'Suspicious Transaction Reports Analysis',
    org: 'ICAR — Basel Institute on Governance',
    date: '08/2026',
  },
  {
    name: 'Claude 101, Claude Code 101, Claude Platform 101, AI Fluency, AI Capabilities and Limitations',
    org: 'Anthropic',
    date: '06–09/2026',
  },
]

const label =
  "font-mono text-[10px] text-accent tracking-[0.2em] uppercase mb-10 flex items-center gap-4 after:content-[''] after:h-px after:bg-white/[0.07] after:w-20"

function Row({ title, sub, date, children }: { title: string; sub: string; date: string; children?: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-2 md:gap-8 py-6 border-b border-white/[0.07]"
    >
      <p className="font-mono text-[11px] text-muted tracking-[0.1em]">{date}</p>
      <div>
        <p className="text-lg font-bold tracking-[-0.01em]">{title}</p>
        <p className="font-mono text-[11px] text-accent tracking-[0.05em] mt-1">{sub}</p>
        {children && <p className="font-mono text-[12px] text-muted leading-[1.9] mt-3 max-w-xl">{children}</p>}
      </div>
    </motion.div>
  )
}

export function Experience() {
  return (
    <section id="experience" className="px-8 md:px-12 py-28">
      <p className={label.replace('mb-10', 'mb-20')}>Experience</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          {jobs.map((job) => (
            <Row key={job.role} title={job.role} sub={job.org} date={job.period}>
              {job.text}
            </Row>
          ))}
        </div>

        <div className="flex flex-col gap-16">
          <div>
            <p className={label}>Training</p>
            {training.map((t) => (
              <Row key={t.name} title={t.name} sub={t.org} date={t.date} />
            ))}
          </div>
          <div>
            <p className={label}>Certifications</p>
            {certifications.map((c) => (
              <Row key={c.name} title={c.name} sub={c.org} date={c.date} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
