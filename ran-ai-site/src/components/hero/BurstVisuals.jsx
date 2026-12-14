// The photo cards and badges that fly out of the logo in the hero.

/**
 * Industry photo in a glass frame, tinted in the brand colours,
 * with an icon, title and one-line caption along the bottom.
 * `side` tilts the card slightly towards the logo.
 */
export function PhotoCard({ image, label, caption, Icon, width = 260, height = 160, side = 'left' }) {
  return (
    <div className={`photo-card photo-card-${side}`} style={{ width, height }}>
      <div className="photo-frame">
        <img src={image} alt="" width={width} height={height} loading="eager" decoding="async" />
        <div className="photo-caption">
          <span className="photo-icon">
            <Icon size={16} strokeWidth={2.2} />
          </span>
          <span>
            <strong>{label}</strong>
            <small>{caption}</small>
          </span>
        </div>
      </div>
    </div>
  )
}

export function Badge({ color, children }) {
  return (
    <div className="badge">
      <i style={{ background: color }} />
      {children}
    </div>
  )
}
