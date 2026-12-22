import AuthScene from './AuthScene'
import PublicHeader from './PublicHeader'

export default function AuthLayout({ title, headline, scene, children }) {
  const [first, second, third] = headline

  return (
    <div className="flex min-h-screen flex-col bg-band">
      <PublicHeader />
      <main className="flex flex-1 items-center overflow-hidden">
        <div className="shell flex flex-col gap-9 py-9 lg:flex-row lg:items-center lg:gap-11 lg:py-14">
          <div className="min-w-0 flex-1">
            <p className="headline text-[clamp(2.75rem,6.4vw,5.6rem)] text-band-ink">
              <span className="block animate-rise">{first}</span>
              <span className="block animate-rise text-coral [animation-delay:90ms]">{second}</span>
              <span className="block animate-rise [animation-delay:180ms]">{third}</span>
            </p>
            <AuthScene name={scene} />
          </div>

          <div className="relative w-full animate-rise rounded-xl [animation-delay:150ms] bg-canvas p-6 sm:p-9 lg:max-w-115">
            <h1 className="mb-5 text-4xl leading-none font-extrabold tracking-tight">{title}</h1>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
