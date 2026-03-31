import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Página Não Encontrada",
  robots: "noindex, nofollow",
};

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="text-6xl font-bold text-amber-400 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-white mb-4">Página Não Encontrada</h2>
      <p className="text-gray-400 mb-8 max-w-md mx-auto">
        A página que procura não existe ou foi movida. Volte à página inicial para encontrar o que procura.
      </p>
      <Link
        href="/"
        className="inline-block bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold py-3 px-8 rounded-lg transition-all"
      >
        Voltar ao Início
      </Link>
    </div>
  );
}
