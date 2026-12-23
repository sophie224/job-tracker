import { useAuth } from '../hooks/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import Band from '../components/Band'
import Navbar from '../components/Navbar'
import PageHeader from '../components/PageHeader'
import PublicHeader from '../components/PublicHeader'
import { t } from '../i18n'
import { formatDate } from '../utils/dateTime'

const UPDATED = '2026-12-23'
const SECTIONS = ['what', 'why', 'where', 'who', 'browser', 'delete']
const CONTACT = 'https://github.com/sophie224'

export default function Privacy() {
  usePageTitle(t('privacy.title'))
  const { user } = useAuth()

  return (
    <>
      {user ? <Navbar /> : <PublicHeader />}
      <main>
        <Band>
          <PageHeader title={t('privacy.title')} description={t('privacy.updated', { date: formatDate(UPDATED) })} />
        </Band>
        <div className="shell flex flex-col gap-9 py-12">
          {SECTIONS.map((name) => (
            <section key={name} className="max-w-prose">
              <h2 className="section-title">{t(`privacy.${name}Title`)}</h2>
              <p className="mt-2.5">{t(`privacy.${name}Text`)}</p>
            </section>
          ))}
          <section className="max-w-prose">
            <h2 className="section-title">{t('privacy.contactTitle')}</h2>
            <p className="mt-2.5">
              {t('privacy.contactText')}{' '}
              <a href={CONTACT} target="_blank" rel="noreferrer" className="text-link">github.com/sophie224</a>
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
