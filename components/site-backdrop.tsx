import Image from 'next/image'

export function SiteBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="backdrop-in absolute inset-0">
        <div className="site-mark">
          <Image
            src="/images/munsoc-logo.jpg"
            alt=""
            width={1124}
            height={1407}
            priority
            className="h-auto w-full max-w-none select-none"
          />
        </div>
      </div>
    </div>
  )
}
