import { useEffect, useRef, useState } from 'react'

export default function LineReveal({ text }: { text: string }) {
  const root = useRef<HTMLSpanElement>(null)
  const [lines, setLines] = useState<string[]>([text])
  const [measured, setMeasured] = useState(false)

  useEffect(() => {
    let frame = 0
    const measure = () => {
      const element = root.current
      if (!element) return
      const computed = window.getComputedStyle(element)
      const probe = document.createElement('span')
      probe.setAttribute('aria-hidden', 'true')
      probe.style.position = 'absolute'
      probe.style.display = 'block'
      probe.style.visibility = 'hidden'
      probe.style.pointerEvents = 'none'
      probe.style.left = '-10000px'
      probe.style.top = '0'
      probe.style.width = `${element.getBoundingClientRect().width}px`
      probe.style.font = computed.font
      probe.style.fontFamily = computed.fontFamily
      probe.style.fontSize = computed.fontSize
      probe.style.fontWeight = computed.fontWeight
      probe.style.letterSpacing = computed.letterSpacing
      probe.style.lineHeight = computed.lineHeight
      probe.style.textTransform = computed.textTransform
      const words = text.split(/\s+/).filter(Boolean)
      words.forEach((word, index) => {
        const span = document.createElement('span')
        span.textContent = word
        span.dataset.word = String(index)
        probe.appendChild(span)
        if (index < words.length - 1) probe.appendChild(document.createTextNode(' '))
      })
      document.body.appendChild(probe)
      const grouped: string[] = []
      let top = -1
      Array.from(probe.querySelectorAll('span')).forEach((word) => {
        if (word.offsetTop !== top) {
          grouped.push(word.textContent || '')
          top = word.offsetTop
        } else {
          grouped[grouped.length - 1] += ` ${word.textContent || ''}`
        }
      })
      probe.remove()
      if (grouped.length > 0) setLines(grouped)
      frame = requestAnimationFrame(() => setMeasured(true))
    }
    document.fonts.ready.then(measure)
    return () => cancelAnimationFrame(frame)
  }, [text])

  return (
    <span ref={root} className={`line-reveal${measured ? ' is-measured' : ''}`}>
      {lines.map((line, index) => (
        <span className="line-reveal__mask" key={`${line}-${index}`}>
          <span style={{ animationDelay: `${140 + index * 140}ms` }}>{line}{' '}</span>
        </span>
      ))}
    </span>
  )
}
