import type { Metadata } from "next";
import Link from "next/link";
import { casinos } from "@/data/casinos";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Reviews de Casinos Online em Portugal",
  description: "Leia as nossas análises detalhadas dos melhores casinos online em Portugal. Avaliamos segurança, bónus, jogos, métodos de pagamento e suporte.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/reviews" },
};

export default function ReviewsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Reviews" }]} />
      <div className="py-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Reviews de Casinos</h1>
        <p className="text-gray-400 max-w-2xl mb-8">
          Análises detalhadas e imparciais dos melhores casinos online em Portugal. Cada review cobre bónus,
          jogos, métodos de pagamento e experiência geral.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
        {casinos.map((casino) => (
          <Link
            key={casino.id}
            href={`/reviews/${casino.slug}`}
            className="group bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6 hover:border-amber-500/30 transition-all"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center text-xl font-bold text-amber-400 border border-amber-500/20">
                {casino.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-white font-bold group-hover:text-amber-400 transition-colors">{casino.name}</h2>
                <div className="flex items-center gap-1">
                  <span className="text-amber-400 font-semibold text-sm">{casino.rating}/100</span>
                  {casino.isNew && (
                    <span className="bg-green-500/20 text-green-400 text-[10px] font-bold px-1.5 py-0.5 rounded ml-1">NOVO</span>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-amber-500/5 border border-amber-500/10 rounded-lg p-3 mb-4">
              <p className="text-amber-400 font-bold">{casino.bonus.welcome}</p>
              <p className="text-gray-400 text-sm">+ {casino.bonus.freeSpins}</p>
            </div>

            <div className="space-y-2 mb-4">
              {casino.pros.slice(0, 3).map((pro) => (
                <div key={pro} className="flex items-start gap-2">
                  <svg className="w-4 h-4 text-green-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-400 text-sm">{pro}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <div className="flex gap-1.5">
                {casino.paymentMethods.slice(0, 3).map((m) => (
                  <span key={m} className="text-gray-500 text-[10px] bg-white/5 px-1.5 py-0.5 rounded">{m}</span>
                ))}
              </div>
              <span className="text-amber-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                Ver review →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
