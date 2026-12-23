import { useEffect, useRef, useState } from 'react'

const inscriptions = [
  { text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', className: 'slate-bismillah' },
  { text: 'أكاديمية', className: 'slate-academy' },
  { text: 'أهل الكتاب والسنة', className: 'slate-name' },
  { text: 'للدراسات الإسلامية والعربية', className: 'slate-studies' },
]

function Slate() {
  const slateRef = useRef(null)
  const [hasEntered, setHasEntered] = useState(false)
  const [replay, setReplay] = useState(0)

  useEffect(() => {
    if (typeof window.IntersectionObserver !== 'function' || !slateRef.current) return undefined

    const observer = new window.IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true)
        observer.disconnect()
      }
    }, { threshold: 0.25 })

    observer.observe(slateRef.current)
    return () => observer.disconnect()
  }, [])

  function replayWriting() {
    setReplay((current) => current + 1)
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      replayWriting()
    }
  }

  return (
    <div
      className={[
        'slate',
        hasEntered ? 'is-entered' : '',
        replay > 0 ? 'replay-writing' : '',
      ].filter(Boolean).join(' ')}
      ref={slateRef}
      role="button"
      tabIndex={0}
      aria-label="Replay the Qur'an board writing"
      onClick={replayWriting}
      onKeyDown={handleKeyDown}
    >
      <svg className="slate-art" viewBox="0 0 300 440" role="presentation" aria-hidden="true">
        <defs>
          <filter id="wood-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.09 0.004"
              numOctaves="2"
              seed="8"
              result="grain"
            />
            <feBlend in="SourceGraphic" in2="grain" mode="multiply" />
          </filter>
          <clipPath id="board-shape">
            <path d="M122 70V42a28 28 0 0 1 56 0v28c40 2 88 6 104 24q-8 160 2 330q-134 22-268 0q10-170 2-330c16-18 64-22 104-24zM150 30a10 10 0 1 0 .1 0z" />
          </clipPath>
        </defs>
        <path
          className="slate-board"
          fillRule="evenodd"
          d="M122 70V42a28 28 0 0 1 56 0v28c40 2 88 6 104 24q-8 160 2 330q-134 22-268 0q10-170 2-330c16-18 64-22 104-24zM150 30a10 10 0 1 0 .1 0z"
        />
        <rect
          x="0"
          y="0"
          width="300"
          height="440"
          fill="white"
          clipPath="url(#board-shape)"
          filter="url(#wood-grain)"
          opacity="0.14"
        />
      </svg>
      <div className="slate-inscription" dir="rtl" lang="ar">
        {inscriptions.map(({ text, className }, index) => (
          <p
            className={`slate-line ${className}`}
            key={`${text}-${replay}`}
            style={{ '--line-index': index }}
          >
            {text}
          </p>
        ))}
      </div>
    </div>
  )
}

export default Slate
