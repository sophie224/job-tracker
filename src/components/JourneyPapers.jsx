import PaperSheet from './PaperSheet'
import { t } from '../i18n'

function Drop({ delay, children }) {
  return (
    <g className="animate-rise in-data-[shown=false]:paused" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </g>
  )
}

export default function JourneyPapers() {
  return (
    <g>
      <Drop delay={150}>
        <PaperSheet x={8} y={78} rotate={-9} width={104} height={82} title="UI Engineer" lines={[70, 52]} />
        <PaperSheet x={104} y={34} rotate={5} width={124} height={86} title="React Engineer" lines={[88, 64]} />
        <PaperSheet x={168} y={112} rotate={13} width={86} height={64} title="Intern" lines={[50]} />
      </Drop>
      <Drop delay={550}>
        <PaperSheet x={330} y={150} rotate={-6} width={82} height={106} title="CV" lines={[56, 56, 38, 50]} />
        <path
          d="M388 140v26a7 7 0 0 1-14 0v-32a11 11 0 0 1 22 0v30"
          fill="none"
          className="stroke-band-muted"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </Drop>
      <Drop delay={1000}>
        <path d="M716 62h88v48h-50l-16 18v-18h-22z" className="fill-paper" />
        <text x="729" y="92" fontSize="18" fontWeight="700" className="fill-band [font-stretch:62.5%]">{t('home.question')}</text>
      </Drop>
      <Drop delay={1350}>
        <path d="M832 98h84v44h-14v16l-16-16h-54z" className="fill-interview" />
        <text x="845" y="126" fontSize="18" fontWeight="700" className="fill-band [font-stretch:62.5%]">{t('home.answer')}</text>
      </Drop>
      <Drop delay={1500}>
        <PaperSheet x={1000} y={158} rotate={-5} width={92} height={106} title={t('home.offerPaper')} lines={[62, 46]}>
          <path
            d="M12 88c8-16 14-14 12-2s8 0 14-7 6 9 14 3 10-2 16-4"
            fill="none"
            className="stroke-brand"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </PaperSheet>
      </Drop>
    </g>
  )
}
