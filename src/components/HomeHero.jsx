import { Link } from 'react-router-dom'
import CalendarPage from './CalendarPage'
import DemoButton from './DemoButton'
import JourneyMap from './JourneyMap'
import JourneyPapers from './JourneyPapers'
import { t } from '../i18n'

const STOPS = [
  { label: 'home.stopSave', glyph: 'save' },
  { label: 'home.stopApply', glyph: 'apply' },
  { label: 'home.stopInterview', glyph: 'talk' },
  { label: 'home.stopOffer', glyph: 'done' },
]

function sampleInterviewDate() {
  const date = new Date()
  date.setDate(date.getDate() + 3)
  date.setHours(19, 30, 0, 0)
  return date
}

export default function HomeHero() {
  const stops = STOPS.map((stop) => ({ ...stop, label: t(stop.label) }))

  return (
    <section className="overflow-hidden bg-band text-band-ink">
      <div className="shell pt-9 pb-10 lg:pt-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="headline text-[clamp(2.75rem,7vw,6.1rem)]">
              <span className="block animate-rise">{t('home.hero1')}</span>
              <span className="block animate-rise text-coral [animation-delay:90ms]">{t('home.hero2')}</span>
              <span className="block animate-rise [animation-delay:180ms]">{t('home.hero3')}</span>
            </h1>
            <p className="mt-6 max-w-lg animate-rise [animation-delay:270ms] text-xl text-band-muted">
              {t('home.intro')}
            </p>
            <div className="mt-7 flex animate-rise [animation-delay:360ms] flex-wrap items-start gap-3.5">
              <Link to="/signup" className="btn-primary btn-lg">{t('home.start')}</Link>
              <DemoButton className="btn-band btn-lg" />
            </div>
          </div>

          <CalendarPage date={sampleInterviewDate()}>
            <p className="font-bold">{t('home.sampleInterview')}</p>
            <p>{t('home.sampleInterviewDetails')}</p>
          </CalendarPage>
        </div>

        <div id="how-it-works" className="mt-11 scroll-mt-6">
          <JourneyMap stops={stops} label={t('home.journey')}>
            <JourneyPapers />
          </JourneyMap>
        </div>
      </div>
    </section>
  )
}
