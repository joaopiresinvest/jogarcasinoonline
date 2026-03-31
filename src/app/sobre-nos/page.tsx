import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Sobre Nós - Quem Somos",
  description: "Conheça a equipa por trás do JogarCasinoOnline. Somos especialistas em casinos online em Portugal, dedicados a fornecer análises imparciais e atualizadas.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/sobre-nos" },
};

export default function SobreNosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Sobre Nós" }]} />
      <div className="max-w-3xl mx-auto py-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Sobre Nós</h1>

        <div className="space-y-6 text-gray-400 leading-relaxed">
          <p>
            Bem-vindo ao <span className="text-amber-400 font-semibold">JogarCasinoOnline</span>, o seu guia de
            confiança para os melhores casinos online em Portugal. Fundado em 2024, o nosso objetivo é ajudar os
            jogadores portugueses a encontrar as melhores experiências de jogo online de forma segura e informada.
          </p>

          <h2 className="text-xl font-bold text-white pt-4">A Nossa Missão</h2>
          <p>
            Acreditamos que todos os jogadores merecem acesso a informação imparcial e atualizada sobre casinos online.
            A nossa missão é comparar, analisar e classificar os melhores casinos disponíveis em Portugal, focando-nos
            na segurança, qualidade dos bónus, variedade de jogos e, especialmente, nos métodos de pagamento preferidos
            pelos portugueses como Multibanco e MB Way.
          </p>

          <h2 className="text-xl font-bold text-white pt-4">Como Avaliamos os Casinos</h2>
          <p>A nossa equipa de especialistas avalia cada casino com base em critérios rigorosos:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
            {[
              "Licenciamento e regulação",
              "Segurança e encriptação",
              "Variedade de jogos",
              "Qualidade dos bónus",
              "Métodos de pagamento PT",
              "Velocidade de levantamentos",
              "Suporte ao cliente",
              "Experiência mobile",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 bg-[#0f0f2e] border border-amber-500/10 rounded-lg p-3">
                <svg className="w-5 h-5 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm text-gray-300">{item}</span>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-bold text-white pt-4">Jogo Responsável</h2>
          <p>
            O jogo responsável está no centro de tudo o que fazemos. Incentivamos todos os jogadores a estabelecer
            limites, jogar apenas por diversão e nunca arriscar dinheiro que não podem perder. Se precisar de ajuda,
            contacte a Linha de Apoio ao Jogador: <a href="tel:1413" className="text-amber-400 hover:underline">1413</a>.
          </p>

          <h2 className="text-xl font-bold text-white pt-4">Contacto</h2>
          <p>
            Tem alguma questão ou sugestão? Entre em contacto connosco através do email{" "}
            <a href="mailto:contacto@jogarcasinoonline.com" className="text-amber-400 hover:underline">
              contacto@jogarcasinoonline.com
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
