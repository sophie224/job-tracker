import { t } from '../i18n'
import { FOLLOW_UP_DAYS } from '../utils/followUps'
import FollowUpItem from './FollowUpItem'
import Reveal from './Reveal'

const MAX_SHOWN = 5

export default function FollowUps({ followUps, onDone }) {
  if (followUps.length === 0) return null

  const shown = followUps.slice(0, MAX_SHOWN)

  return (
    <Reveal as="section">
      <h2 className="section-title">{t('followUps.title')}</h2>
      <p className="mt-1.5 text-muted">{t('followUps.text', { days: FOLLOW_UP_DAYS })}</p>
      <ul className="mt-3 border-y border-line">
        {shown.map((followUp) => (
          <FollowUpItem key={followUp.application.id} followUp={followUp} onDone={onDone} />
        ))}
      </ul>
      {followUps.length > shown.length && (
        <p className="mt-3 text-sm text-muted">
          {t('followUps.more', { shown: shown.length, total: followUps.length })}
        </p>
      )}
    </Reveal>
  )
}
