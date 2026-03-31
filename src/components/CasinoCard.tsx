import Link from "next/link";
import Image from "next/image";
import type { Casino } from "@/data/casinos";

function StarRating({ rating }: { rating: number }) {
  const stars = Math.round(rating / 20);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= stars ? "text-amber-400" : "text-gray-600"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function CasinoCard({ casino, index }: { casino: Casino; index: number }) {
  return (
    <div className="bg-gradient-to-r from-[#0f0f2e] to-[#1a1a3e] rounded-xl border border-amber-500/10 hover:border-amber-500/30 transition-all duration-300 overflow-hidden group">
      <div className="flex flex-col lg:flex-row items-stretch">
        {/* Rank Badge */}
        <div className="flex lg:flex-col items-center justify-center bg-gradient-to-b from-amber-500/20 to-amber-600/10 px-4 py-3 lg:px-6 lg:py-0 lg:min-w-[80px]">
          <span className="text-amber-400 font-bold text-2xl">#{index + 1}</span>
        </div>

        {/* Casino Info */}
        <div className="flex-1 p-4 lg:p-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Logo & Name */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center shrink-0 border border-amber-500/20 overflow-hidden p-1.5">
                <Image
                  src={casino.logo}
                  alt={`${casino.name} logo`}
                  width={48}
                  height={48}
                  className="object-contain w-full h-full"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold text-lg">{casino.name}</h3>
                  {casino.isNew && (
                    <span className="bg-green-500/20 text-green-400 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                      Novo
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <StarRating rating={casino.rating} />
                  <span className="text-gray-400 text-sm">{casino.rating}/100</span>
                </div>
              </div>
            </div>

            {/* Bonus Info */}
            <div className="flex-1 sm:text-center">
              <p className="text-amber-400 font-bold text-lg">{casino.bonus.welcome}</p>
              <p className="text-gray-400 text-sm">+ {casino.bonus.freeSpins}</p>
              {casino.bonus.code && (
                <p className="text-green-400 text-xs mt-1">
                  Código: <span className="font-mono bg-green-500/10 px-1.5 py-0.5 rounded">{casino.bonus.code}</span>
                </p>
              )}
            </div>

            {/* Features */}
            <div className="hidden xl:flex flex-wrap gap-1.5 max-w-[200px]">
              {casino.features.slice(0, 3).map((feature) => (
                <span
                  key={feature}
                  className="bg-white/5 text-gray-300 text-[11px] px-2 py-1 rounded"
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* CTA & Votes */}
            <div className="flex sm:flex-col items-center gap-3 sm:gap-2 w-full sm:w-auto">
              <a
                href={casino.affiliateLink}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="flex-1 sm:flex-none bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold py-3 px-6 rounded-lg text-sm transition-all duration-200 text-center whitespace-nowrap shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40"
              >
                OBTER BÓNUS →
              </a>
              <div className="text-center">
                <p className="text-gray-500 text-xs">{casino.votes.toLocaleString("pt-PT")} votos</p>
                <p className="text-gray-600 text-[10px]">Min. {casino.bonus.minDeposit} | {casino.bonus.wagering} wagering</p>
              </div>
            </div>
          </div>

          {/* Payment Methods Row */}
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5">
            <span className="text-gray-500 text-xs">Pagamentos:</span>
            <div className="flex flex-wrap gap-1.5">
              {casino.paymentMethods.slice(0, 5).map((method) => (
                <span key={method} className="text-gray-400 text-[10px] bg-white/5 px-1.5 py-0.5 rounded">
                  {method}
                </span>
              ))}
              {casino.paymentMethods.length > 5 && (
                <span className="text-gray-500 text-[10px]">+{casino.paymentMethods.length - 5}</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
