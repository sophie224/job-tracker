import Reveal from './Reveal'
import StageHeading from './StageHeading'
import { statusLabel } from '../utils/statuses'
import { t } from '../i18n'

const COLUMNS = [
  { status: 'wishlist', count: 1, cards: [['Frontend Developer', 'Orbit Games', 'Remote']] },
  {
    status: 'applied',
    count: 2,
    cards: [['React Engineer', 'Northwind Bank', 'Remote'], null, ['Web Developer', 'Atlas Logistics', 'Vienna']],
  },
  {
    status: 'interview',
    count: 2,
    cards: [['Frontend Developer', 'Pixel Studio', 'Prague'], ['Frontend Intern', 'Brightline', 'Prague']],
  },
  { status: 'offer', count: 1, cards: [['UI Engineer', 'Lumen Health', 'Berlin']] },
]

function SampleCard({ card }) {
  if (!card) return <li className="h-25 rounded-lg border-2 border-dashed border-band-line-strong" aria-hidden="true" />

  const [position, company, location] = card
  return (
    <li className="rounded-lg bg-band-soft px-4 py-3 leading-snug">
      <p className="font-bold">{position}</p>
      <p className="text-sm text-band-muted">{company}</p>
      <p className="mt-1 text-sm font-semibold text-band-muted">{location}</p>
    </li>
  )
}

function DraggedCard() {
  return (
    <li className="relative z-1 -translate-x-8 translate-y-1 -rotate-4 animate-carry rounded-lg [animation-delay:700ms] in-data-[shown=false]:paused bg-paper px-4 py-3 leading-snug text-band">
      <p className="font-bold">JavaScript Developer</p>
      <p className="text-sm">Fjord Analytics</p>
      <svg viewBox="0 0 30 34" className="absolute right-4 -bottom-3.5 h-8.5 w-7.5" aria-hidden="true">
        <path
          d="M4 2l20 17-10 1 6 11-5 2-5-11-7 7z"
          className="fill-white stroke-band"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </li>
  )
}

export default function HomeBoard() {
  return (
    <section className="shell py-16 lg:py-21">
      <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="headline text-[clamp(2.6rem,5vw,4.25rem)]">
          {t('home.boardTitle1')} <span className="lg:block">{t('home.boardTitle2')}</span>
        </h2>
        <p className="max-w-md text-xl text-muted">
          {t('home.boardText')}
        </p>
      </Reveal>

      <Reveal className="mt-10 overflow-x-auto rounded-xl bg-band text-band-ink [scrollbar-color:var(--color-band-line-strong)_transparent]" tabIndex={0} role="group" aria-label={t('home.boardSample')}>
        <div className="grid min-w-[58rem] grid-cols-4 gap-x-5 px-7 pt-7 pb-12">
          {COLUMNS.map(({ status, count, cards }) => (
            <div key={status}>
              <StageHeading status={status} label={statusLabel(status)} count={count} as="h3" />
              <ul className="mt-3 flex flex-col gap-2.5">
                {cards.map((card, index) => <SampleCard key={index} card={card} />)}
                {status === 'interview' && <DraggedCard />}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
