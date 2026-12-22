/**
 * Accessible split-word text wrapper for GSAP masked line/word reveals.
 * Keeps full sentence text in `aria-label` on the outer heading/paragraph and
 * marks split spans `aria-hidden="true"`. Visible by default without JS.
 */
export default function SplitReveal({
  as: Component = 'h1',
  text,
  id,
  className = '',
  style,
  ...rest
}) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean)

  return (
    <Component id={id} aria-label={text} className={className} style={style} {...rest}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden="true">
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span data-split-item className="inline-block md:will-change-transform">
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Component>
  )
}
