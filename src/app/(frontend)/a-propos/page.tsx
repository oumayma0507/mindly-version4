import { HeroAPropos } from '@/components/a-propos/HeroAPropos'
import { EquipeAPropos } from '@/components/a-propos/EquipeAPropos'
import { ValeursAPropos } from '@/components/a-propos/ValeursAPropos'
import { ObjectifsAPropos } from '@/components/a-propos/ObjectifsAPropos'

export const dynamic = 'force-static'

export default function PageAPropos() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F8F5FF] px-4 py-14 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl relative">
        <HeroAPropos />
        <EquipeAPropos />
        <ValeursAPropos />
        <ObjectifsAPropos />
      </div>
    </main>
  )
}
