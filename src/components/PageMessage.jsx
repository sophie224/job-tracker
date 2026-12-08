export default function PageMessage({ title, children, tone = 'default' }) {
  return (
    <div
      className={`mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center ${
        tone === 'error' ? 'text-danger' : 'text-muted'
      }`}
    >
      {title && <h1 className="text-2xl font-semibold">{title}</h1>}
      {children}
    </div>
  )
}
