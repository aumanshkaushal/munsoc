import { ReworkNotice } from '@/components/rework-notice'
import { SiteBackdrop } from '@/components/site-backdrop'

export default function Page() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden px-6 pt-8 pb-6 sm:px-12 sm:pt-10 sm:pb-8 lg:px-16">
      <SiteBackdrop />
      <ReworkNotice />
    </main>
  )
}
