import { useEffect, useState } from 'react'
import { FiX } from 'react-icons/fi'

export default function Gallery({ gallery }) {
  const [activeItem, setActiveItem] = useState(null)

  useEffect(() => {
    if (!activeItem) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveItem(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeItem])

  if (!gallery || gallery.length === 0) return null

  return (
    <section aria-labelledby="screens-heading" className="border-b border-border py-12">
      <p className="kicker">Screens</p>
      <h2 id="screens-heading" className="mt-2 font-display text-2xl font-bold text-text md:text-3xl">
        Interface gallery
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {gallery.map((item) => (
          <div
            key={item.src}
            className="overflow-hidden rounded-md border border-border bg-surface"
          >
            {item.type === 'video' ? (
              <video
                src={item.src}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="block w-full text-left"
                aria-label={`View larger: ${item.alt}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={1280}
                  height={720}
                  loading="lazy"
                  className="aspect-video w-full object-cover"
                />
              </button>
            )}
          </div>
        ))}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-bg/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-5xl overflow-hidden rounded-md border border-border bg-surface p-2 shadow-lg"
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close image preview"
              className="absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-surface text-text hover:border-accent active:border-accent"
            >
              <FiX className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              width={1280}
              height={720}
              className="mx-auto max-h-[78dvh] w-auto max-w-full rounded-sm object-contain sm:max-h-[82dvh]"
            />
          </div>
        </div>
      )}
    </section>
  )
}
