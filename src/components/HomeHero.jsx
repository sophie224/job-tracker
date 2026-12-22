import { Link } from 'react-router-dom'
import CalendarPage from './CalendarPage'
import DemoButton from './DemoButton'
import JourneyMap from './JourneyMap'
import JourneyPapers from './JourneyPapers'

const STOPS = [
  { label: 'Save the job', glyph: 'save' },
  { label: 'Apply', glyph: 'apply' },
  { label: 'Interview', glyph: 'talk' },
  { label: 'Offer', glyph: 'done' },
]

function sampleInterviewDate() {
  const date = new Date()
  date.setDate(date.getDate() + 3)
  date.setHours(19, 30, 0, 0)
  return date
}

export default function HomeHero() {
  return (
    <section className="overflow-hidden bg-band text-band-ink">
      <div className="shell pt-9 pb-10 lg:pt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="headline text-[clamp(2.75rem,7vw,6.1rem)]">
              <span className="block animate-rise">Job hunting?</span>
              <span className="block animate-rise text-coral [animation-delay:90ms]">Keep every lead</span>
              <span className="block animate-rise [animation-delay:180ms]">moving.</span>
            </h1>
            <p className="mt-6 max-w-lg animate-rise [animation-delay:270ms] text-xl text-band-muted">
              Save jobs, log interviews and keep the right CV with each application. You always know
              what comes next.
            </p>
            <div className="mt-7 flex animate-rise [animation-delay:360ms] flex-wrap items-start gap-3.5">
              <Link to="/signup" className="btn-primary btn-lg">Start tracking</Link>
              <DemoButton className="btn-band btn-lg" />
            </div>
          </div>

          <CalendarPage date={sampleInterviewDate()}>
            <p className="font-bold">Technical round at Pixel Studio</p>
            <p>In 3 days. Live coding, 90 minutes.</p>
          </CalendarPage>
        </div>

        <div id="how-it-works" className="mt-11 scroll-mt-6">
          <JourneyMap stops={STOPS} label="Save the job, apply, interview, offer">
            <JourneyPapers />
          </JourneyMap>
        </div>
      </div>
    </section>
  )
}
