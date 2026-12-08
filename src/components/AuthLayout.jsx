import Logo from './Logo'

const STAGES = [
  { label: 'Wishlist', color: 'bg-wishlist', width: 'w-full' },
  { label: 'Applied', color: 'bg-applied', width: 'w-4/5' },
  { label: 'Interview', color: 'bg-interview', width: 'w-1/2' },
  { label: 'Offer', color: 'bg-offer', width: 'w-1/5' },
]

export default function AuthLayout({ title, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-nav p-12 text-white lg:flex">
        <Logo />
        <div className="max-w-sm">
          <p className="font-display text-4xl leading-tight font-bold">
            Every application, from first look to offer.
          </p>
          <ul className="mt-10 flex flex-col gap-3" aria-hidden="true">
            {STAGES.map((stage, index) => (
              <li key={stage.label} className="flex items-center gap-4">
                <span className="w-20 text-sm text-nav-ink">{stage.label}</span>
                <span className="h-2.5 flex-1">
                  <span
                    className={`block h-full origin-left animate-[grow_700ms_ease-out_both] rounded-full ${stage.color} ${stage.width}`}
                    style={{ animationDelay: `${index * 120}ms` }}
                  />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-nav-ink">Track jobs, interviews and CVs in one place.</p>
      </aside>

      <main className="flex items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <Logo className="mb-10 lg:hidden" />
          <h1 className="mb-6 text-3xl font-bold tracking-tight">{title}</h1>
          {children}
        </div>
      </main>
    </div>
  )
}
