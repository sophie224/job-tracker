import Reveal from './Reveal'

function DashboardArt() {
  return (
    <>
      <path d="M2 36h11v16H2z" className="fill-wishlist" />
      <path d="M16 10h11v42H16z" className="fill-applied" />
      <path d="M30 24h11v28H30z" className="fill-interview" />
      <path d="M44 36h11v16H44z" className="fill-offer" />
    </>
  )
}

function BoardArt() {
  return (
    <>
      <path d="M3 6h14v44H3zM21 6h14v44H21zM39 6h14v44H39z" className="fill-band-line" />
      <path d="M3 10h14v12H3zM3 26h14v12H3z" className="fill-applied" />
      <path d="M39 10h14v12H39z" className="fill-offer" />
      <path d="M21 15l14 3-3 13-14-3z" className="fill-paper" />
    </>
  )
}

function InterviewArt() {
  return (
    <>
      <path d="M5 8h46v44H5z" className="fill-paper" />
      <path d="M5 8h46v11H5z" className="fill-brand" />
      <path
        d="M21 27c10-6 20 0 18 9s-17 11-21 3 0-9 5-13"
        fill="none"
        className="stroke-brand"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </>
  )
}

function CvArt() {
  return (
    <>
      <path d="M14 3h28v42H14z" className="fill-paper-edge" transform="rotate(8 28 28)" />
      <path d="M10 8h32v44H10z" className="fill-paper" />
      <path d="M16 18h10M16 27h20M16 35h20M16 43h12" className="stroke-band" strokeWidth="3.5" />
    </>
  )
}

const FEATURES = [
  { title: 'Dashboard', text: 'Your search in numbers', Art: DashboardArt },
  { title: 'Board', text: 'Drag a card, change its status', Art: BoardArt },
  { title: 'Interviews', text: 'Dates and notes by job', Art: InterviewArt },
  { title: 'CV storage', text: 'One file per application', Art: CvArt },
]

export default function HomeFeatures() {
  return (
    <section id="features" className="bg-band-soft text-band-ink">
      <ul className="shell grid gap-5 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-band-line">
        {FEATURES.map(({ title, text, Art }, index) => (
          <li key={title} className="lg:px-5 lg:first:pl-0">
            <Reveal delay={index * 90} className="flex items-center gap-4">
            <svg viewBox="0 0 56 56" className="size-14 shrink-0" aria-hidden="true"><Art /></svg>
            <div className="leading-tight">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-0.5 text-sm text-band-muted">{text}</p>
            </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  )
}
