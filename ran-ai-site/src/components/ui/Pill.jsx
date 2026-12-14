/** Small rounded label shown above headings. */
export default function Pill({ children }) {
  return (
    <p className="pill">
      <span className="pill-dot" aria-hidden="true" />
      {children}
    </p>
  )
}
