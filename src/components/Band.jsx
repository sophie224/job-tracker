export default function Band({ children, className = '', ...props }) {
  return (
    <section className={`bg-band text-band-ink ${className}`} {...props}>
      <div className="shell py-9 lg:py-12">{children}</div>
    </section>
  )
}
