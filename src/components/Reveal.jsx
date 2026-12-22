import { useInView } from '../hooks/useInView'

export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const { ref, inView } = useInView()

  return (
    <Tag
      ref={ref}
      data-shown={inView}
      className={`transition-[opacity,translate] duration-800 ease-glide ${
        inView ? '' : 'translate-y-10 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  )
}
