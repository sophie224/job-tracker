import Icon from './Icon'

export default function PageMessage({ title, icon, children, tone = 'default' }) {
  return (
    <div
      className={`mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-16 text-center text-sm ${
        tone === 'error' ? 'text-danger' : 'text-muted'
      }`}
    >
      {icon && (
        <span className="mb-2 flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
          <Icon name={icon} className="size-7" />
        </span>
      )}
      {title && <h1 className="text-2xl font-semibold">{title}</h1>}
      {children}
    </div>
  )
}
