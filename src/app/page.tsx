import { casinos, faqItems } from "@/data/casinos";
import CasinoCard from "@/components/CasinoCard";
import HeroBanner from "@/components/HeroBanner";
import FAQSection from "@/components/FAQSection";
import PaymentMethods from "@/components/PaymentMethods";
import { generateFAQSchema, generateCasinoSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqItems)) }}
      />
      {casinos.map((casino) => (
        <script
          key={casino.id}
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
      ))}

      <HeroBanner />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Casino Rankings */}
        <section className="py-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white">Top 6 Casinos em Portugal</h2>
            <span className="bg-amber-500/10 text-amber-400 text-xs font-medium px-3 py-1 rounded-full border border-amber-500/20">
              Março 2026
            </span>
          </div>
          <div className="space-y-4">
            {casinos.map((casino, index) => (
              <CasinoCard key={casino.id} casino={casino} index={index} />
            ))}
          </div>
          <p className="text-gray-500 text-xs mt-4 text-center">
            #AD +18. T&C aplicam-se. Novos clientes apenas. Min. depósito varia por casino. Jogue com responsabilidade.
          </p>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 border-t border-white/5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
            Porquê Confiar no JogarCasinoOnline?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🔍", title: "Análise Rigorosa", desc: "Cada casino é analisado em detalhe pela nossa equipa de especialistas." },
              { icon: "🛡️", title: "Casinos Seguros", desc: "Recomendamos apenas casinos com licenças válidas e encriptação SSL." },
              { icon: "🇵🇹", title: "Foco em Portugal", desc: "Métodos de pagamento portugueses: Multibanco, MB Way e mais." },
              { icon: "⚡", title: "Sempre Atualizado", desc: "Rankings e bónus atualizados mensalmente para a melhor informação." },
            ].map((item) => (
              <div key={item.title} className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6 text-center">
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Methods */}
        <div className="border-t border-white/5">
          <PaymentMethods />
        </div>

        {/* FAQ */}
        <div className="border-t border-white/5">
          <FAQSection items={faqItems} />
        </div>

        {/* SEO Content */}
        <section className="py-12 border-t border-white/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Casinos Online em Portugal - Guia Completo 2026</h2>
            <div className="prose prose-invert prose-amber max-w-none text-gray-400 space-y-4 text-sm leading-relaxed">
              <p>
                Portugal tem um mercado de casinos online regulamentado e em crescimento, supervisionado pelo SRIJ
                (Serviço de Regulação e Inspeção de Jogos). Os jogadores portugueses podem desfrutar de uma vasta
                gama de jogos de casino online, incluindo slots, roleta, blackjack, poker e jogos ao vivo com dealers reais.
              </p>
              <p>
                No JogarCasinoOnline, analisamos e comparamos os melhores casinos online disponíveis para jogadores
                em Portugal. A nossa equipa avalia cada casino com base em critérios rigorosos, incluindo segurança,
                variedade de jogos, qualidade dos bónus, métodos de pagamento (especialmente os preferidos em Portugal
                como Multibanco e MB Way), velocidade de levantamentos e qualidade do suporte ao cliente.
              </p>
              <p>
                Todos os casinos que recomendamos oferecem bónus de boas-vindas generosos para novos jogadores. Estes
                bónus podem incluir percentagens de match no primeiro depósito (como 100% ou até 300%), rodadas grátis
                em slots populares, e em alguns casos, bónus sem depósito que permitem experimentar o casino sem
                arriscar o seu próprio dinheiro.
              </p>
              <p>
                É importante jogar de forma responsável. Estabeleça limites de depósito e de tempo, nunca jogue com
                dinheiro que não pode perder, e utilize as ferramentas de jogo responsável disponíveis em todos os
                casinos licenciados. Se precisar de ajuda, contacte a Linha de Apoio ao Jogador: 1413.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
