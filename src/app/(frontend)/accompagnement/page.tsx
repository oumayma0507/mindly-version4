import { HeroAccompagnement } from '@/components/accompagnement/HeroAccompagnement'
import { ProcessusAccompagnement } from '@/components/accompagnement/ProcessusAccompagnement'
import { StressAccompagnement } from '@/components/accompagnement/StressAccompagnement'

export const dynamic = 'force-static'

export default function PageAccompagnement() {
  return (
    <div className="relative overflow-hidden bg-[#F8F5FF]">
      <HeroAccompagnement />
      <StressAccompagnement />
      <ProcessusAccompagnement />
    </div>
  )
}
