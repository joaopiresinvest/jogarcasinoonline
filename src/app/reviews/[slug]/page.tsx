import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { casinos } from "@/data/casinos";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateCasinoSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return casinos.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const casino = casinos.find((c) => c.slug === slug);
  if (!casino) return {};
  return {
    title: `${casino.name} Review - Bónus ${casino.bonus.welcome}`,
    description: `Review completa do ${casino.name}. ${casino.bonus.description} Avaliação: ${casino.rating}/100.`,
    alternates: { canonical: `https://www.jogarcasinoonline.com/reviews/${casino.slug}` },
  };
}

export default async function CasinoReviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const casino = casinos.find((c) => c.slug === slug);
  if (!casino) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateCasinoSchema({
              name: casino.name,
              rating: casino.rating,
              votes: casino.votes,
              description: casino.bonus.description,
              url: casino.affiliateLink,
            })
          ),
        }}
      />
      <Breadcrumbs items={[{ label: "Reviews", href: "/reviews" }, { label: casino.name }]} />

      <div className="max-w-4xl mx-auto py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start gap-4 mb-8">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center border border-amber-500/20 shrink-0 overflow-hidden p-2">
            <Image
              src={casino.logo}
              alt={`${casino.name} logo`}
              width={64}
              height={64}
              className="object-contain w-full h-full"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl sm:text-4xl font-bold text-white">{casino.name}</h1>
              {casino.isNew && (
                <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded">NOVO</span>
              )}
            </div>
            <p className="text-gray-400 mt-2">Avaliação: <span className="text-amber-400 font-bold text-lg">{casino.rating}/100</span> ({casino.votes.toLocaleString("pt-PT")} votos)</p>
          </div>
          <a
            href={casino.affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold py-3 px-8 rounded-lg transition-all shadow-lg shadow-amber-500/20 whitespace-nowrap"
          >
            OBTER BÓNUS →
          </a>
        </div>

        {/* Bonus Box */}
        <div className="bg-gradient-to-r from-[#0f0f2e] to-[#1a1a3e] border border-amber-500/20 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-3">Bónus de Boas-Vindas</h2>
          <p className="text-amber-400 text-2xl font-bold mb-2">{casino.bonus.welcome} + {casino.bonus.freeSpins}</p>
          <p className="text-gray-400 mb-4">{casino.bonus.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-gray-500 text-xs">Depósito Mínimo</p>
              <p className="text-white font-semibold">{casino.bonus.minDeposit}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-gray-500 text-xs">Wagering</p>
              <p className="text-white font-semibold">{casino.bonus.wagering}</p>
            </div>
            {casino.bonus.code && (
              <div className="bg-white/5 rounded-lg p-3">
                <p className="text-gray-500 text-xs">Código Bónus</p>
                <p className="text-green-400 font-mono font-semibold">{casino.bonus.code}</p>
              </div>
            )}
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#0f0f2e] border border-green-500/20 rounded-xl p-5">
            <h3 className="text-green-400 font-bold mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Prós
            </h3>
            <ul className="space-y-2">
              {casino.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-green-400 mt-1">+</span> {pro}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#0f0f2e] border border-red-500/20 rounded-xl p-5">
            <h3 className="text-red-400 font-bold mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Contras
            </h3>
            <ul className="space-y-2">
              {casino.cons.map((con) => (
                <li key={con} className="flex items-start gap-2 text-gray-400 text-sm">
                  <span className="text-red-400 mt-1">−</span> {con}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Features */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Características</h2>
          <div className="flex flex-wrap gap-2">
            {casino.features.map((f) => (
              <span key={f} className="bg-amber-500/10 text-amber-400 text-sm px-3 py-1.5 rounded-lg border border-amber-500/20">
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Métodos de Pagamento</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {casino.paymentMethods.map((m) => (
              <div key={m} className="bg-[#0f0f2e] border border-amber-500/10 rounded-lg p-3 text-center">
                <p className="text-white text-sm font-medium">{m}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Game Providers */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Fornecedores de Jogos</h2>
          <div className="flex flex-wrap gap-2">
            {casino.gameProviders.map((g) => (
              <span key={g} className="bg-white/5 text-gray-300 text-sm px-3 py-1.5 rounded-lg">
                {g}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Pronto para jogar no {casino.name}?</h2>
          <p className="text-gray-400 mb-6">Aproveite o bónus de {casino.bonus.welcome} + {casino.bonus.freeSpins}</p>
          <a
            href={casino.affiliateLink}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold py-3 px-10 rounded-lg transition-all shadow-lg shadow-amber-500/20"
          >
            OBTER BÓNUS AGORA →
          </a>
          <p className="text-gray-500 text-xs mt-4">#AD +18. T&C aplicam-se. Novos clientes apenas. Min. depósito {casino.bonus.minDeposit}. Jogue com responsabilidade.</p>
        </div>
      </div>
    </div>
  );
}
