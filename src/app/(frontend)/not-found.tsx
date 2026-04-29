import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-[#faf7fd] via-[#f0e5fa] to-[#ede0f8] px-6">
      <div className="text-center space-y-6">
        <p className="text-8xl font-extrabold text-[#b793e6] leading-none select-none">
          404
        </p>
        <div className="space-y-2 -mt-4">
          <h1 className="text-2xl font-bold text-[#3B2A5A]">
            Page introuvable
          </h1>
          <p className="text-[#b793e6] text-base">
            {"Cette page n'existe pas ou a été déplacée."}
          </p>
        </div>
        <Link href="/accompagnement">
          <Button
            size="lg"
            className="rounded-full bg-gradient-to-r from-[#b793e6] via-[#c56af5] to-[#e070e0] px-10 py-6 text-base font-semibold text-white shadow-md hover:opacity-90"
          >
            {"Retour à l'accueil"}
          </Button>
        </Link>
      </div>
    </div>
  )
}
