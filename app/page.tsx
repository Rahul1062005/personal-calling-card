import { CallingCard } from '@/components/calling-card'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-5 p-6">
      <CallingCard />
      <SiteFooter />
    </div>
  )
}
