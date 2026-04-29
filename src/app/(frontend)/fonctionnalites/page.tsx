import HeroFonctionnalites from '@/components/fonctionnalites/HeroFonctionnalites'
import FonctionnalitePhare from '@/components/fonctionnalites/FonctionnalitePhare'
import NutritionSection from '@/components/fonctionnalites/NutritionSection'
import TabsFonctionnalites from '@/components/fonctionnalites/TabsFonctionnalites'

export const dynamic = 'force-static'

export default function PageFonctionnalites() {
  return (
    <main
      className="fonctionnalites-page bg-[#F3F0FF] font-[family-name:var(--font-zain)] [&_section>.pointer-events-none.absolute.inset-0]:!hidden [&_section]:!bg-transparent"
      style={{
        backgroundImage:
          'radial-gradient(circle at 16% 20%, rgba(137,94,248,0.10), transparent 28%), radial-gradient(circle at 82% 22%, rgba(137,94,248,0.10), transparent 30%), radial-gradient(circle at 50% 80%, rgba(169,135,255,0.08), transparent 30%)',
      }}
    >
      <HeroFonctionnalites />
      <TabsFonctionnalites />
      <FonctionnalitePhare />
      <NutritionSection />
    </main>
  )
}
