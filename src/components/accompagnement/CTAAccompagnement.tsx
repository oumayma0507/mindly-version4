import Link from 'next/link'
import { AppButton } from '@/components/shared/AppButton'

export function CTAAccompagnement() {
  return (
    <section className='relative overflow-hidden bg-[#F8F5FF] px-6 pb-14 pt-3'>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_20%,rgba(137,94,248,0.08),transparent_34%),radial-gradient(circle_at_82%_48%,rgba(137,94,248,0.10),transparent_36%)]" />
      <div className='relative mx-auto max-w-lg overflow-hidden rounded-[1.5rem] border border-[#6F4DD7] bg-[#F7F3FF] px-5 py-7 text-center shadow-[0_12px_28px_rgba(111,77,215,0.28)]'>
        <div className='text-[30px] leading-none'>&#127891;</div>

        <h2 className='mt-4 text-[26px] font-extrabold leading-tight text-[#3B2A5A] sm:text-[30px]'>
          Tu es étudiant·e ? C&apos;est fait <span className='italic'>pour toi.</span>
        </h2>

        <p className='mx-auto mt-3 max-w-md text-[14px] leading-6 text-[#6F4DD7]'>
          Gratuit. Confidentiel. Disponible maintenant via ton université.
        </p>

        <div className='mt-5 flex justify-center'>
          <AppButton asChild size='md'>
            <Link href='/se-connecter'>Commencer gratuitement &#8594;</Link>
          </AppButton>
        </div>
      </div>
    </section>
  )
}
