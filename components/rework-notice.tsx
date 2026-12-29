import { RotatingQuote } from '@/components/rotating-quote'

export function ReworkNotice() {
  return (
    <>
      <section className="relative z-10 flex flex-1 flex-col justify-center py-20">
        <RotatingQuote />
      </section>

      <div
        className="reveal relative z-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-x-10 sm:gap-y-3"
        style={{ animationDelay: '320ms' }}
      >
        <p className="text-base leading-relaxed text-muted-foreground md:whitespace-nowrap">
          Our site is being reworked by{' '}
          <span className="font-typewriter text-[1.08em] font-bold italic tracking-[-0.01em] whitespace-nowrap text-accent">
            human intelligence
          </span>
          .
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
          &copy; 2026 MUNSOC
        </p>
      </div>
    </>
  )
}
