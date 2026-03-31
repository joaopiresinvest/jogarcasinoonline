import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Termos de Serviço",
  description: "Termos e condições de utilização do JogarCasinoOnline.com.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/termos" },
  robots: "noindex, follow",
};

export default function TermosPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Termos de Serviço" }]} />
      <div className="max-w-3xl mx-auto py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Termos de Serviço</h1>
        <div className="space-y-6 text-gray-400 leading-relaxed text-sm">
          <p>Última atualização: Março 2026</p>

          <h2 className="text-lg font-bold text-white pt-4">1. Aceitação dos Termos</h2>
          <p>
            Ao aceder e utilizar o website jogarcasinoonline.com, aceita estar vinculado a estes Termos de Serviço.
            Se não concordar com alguma parte destes termos, não deverá utilizar o nosso website.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">2. Descrição do Serviço</h2>
          <p>
            O JogarCasinoOnline é um website de comparação e informação sobre casinos online. Não operamos nem
            fornecemos serviços de jogo. Fornecemos análises, comparações e links para operadores de casino online terceiros.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">3. Idade Mínima</h2>
          <p>
            O nosso website destina-se exclusivamente a utilizadores com 18 anos ou mais. Ao utilizar este website,
            confirma que tem pelo menos 18 anos de idade.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">4. Links de Afiliados</h2>
          <p>
            Este website contém links de afiliados. Quando clica nestes links e se regista num casino, podemos
            receber uma comissão. Isto não afeta a nossa análise imparcial nem o custo para si.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">5. Isenção de Responsabilidade</h2>
          <p>
            As informações fornecidas neste website são para fins informativos apenas. Não garantimos a exatidão,
            completude ou atualidade das informações. Os bónus e condições dos casinos podem mudar sem aviso prévio.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">6. Jogo Responsável</h2>
          <p>
            O jogo pode ser viciante. Jogue com responsabilidade e dentro dos seus limites financeiros. Se tiver
            problemas com o jogo, contacte a Linha de Apoio ao Jogador: 1413.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">7. Contacto</h2>
          <p>
            Para questões relacionadas com estes termos, contacte-nos em contacto@jogarcasinoonline.com.
          </p>
        </div>
      </div>
    </div>
  );
}
