import { useState } from 'react'

export default function StarRating({ note, interactive = false, onRate }) {
  const [hovered, setHovered] = useState(0)

  const getStarType = (index) => {
    const value = hovered || note
    if (index <= Math.floor(value)) return 'full'
    if (index === Math.ceil(value) && value % 1 >= 0.5) return 'half'
    return 'empty'
  }

  return (
    <div className="star-rating" aria-label={`Note : ${note} sur 5`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const type = getStarType(i)
        return (
          <span
            key={i}
            className={`star star--${type} ${interactive ? 'star--interactive' : ''}`}
            onMouseEnter={() => interactive && setHovered(i)}
            onMouseLeave={() => interactive && setHovered(0)}
            onClick={() => interactive && onRate && onRate(i)}
            role={interactive ? 'button' : undefined}
            aria-label={interactive ? `Noter ${i} sur 5` : undefined}
          >
            {type === 'half' ? '⯨' : '★'}
          </span>
        )
      })}
      <span className="star-value">{note.toFixed(1)}</span>
    </div>
  )
}
