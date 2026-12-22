const FOLD = 14

export default function PaperSheet({ x = 0, y = 0, rotate = 0, width, height, title, lines = [], children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={`M0 0H${width - FOLD}L${width} ${FOLD}V${height}H0Z`} className="fill-paper" />
      <path d={`M${width - FOLD} 0V${FOLD}H${width}Z`} className="fill-paper-edge" />
      {title && (
        <text x="11" y="26" fontSize="16" fontWeight="700" className="fill-band">{title}</text>
      )}
      {lines.map((length, index) => (
        <path key={index} d={`M12 ${43 + index * 14}h${length}`} stroke="#8c8468" strokeWidth="4" />
      ))}
      {children}
    </g>
  )
}
