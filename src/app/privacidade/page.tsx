import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade do JogarCasinoOnline.com. Saiba como protegemos os seus dados pessoais.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/privacidade" },
  robots: "noindex, follow",
};

export default function PrivacidadePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Política de Privacidade" }]} />
      <div className="max-w-3xl mx-auto py-12">
        <h1 className="text-3xl font-bold text-white mb-8">Política de Privacidade</h1>
        <div className="space-y-6 text-gray-400 leading-relaxed text-sm">
          <p>Última atualização: Março 2026</p>

          <h2 className="text-lg font-bold text-white pt-4">1. Informações que Recolhemos</h2>
          <p>
            Podemos recolher informações não pessoais automaticamente, como o tipo de navegador, sistema operativo,
            páginas visitadas e tempo de permanência. Não recolhemos dados pessoais identificáveis a menos que
            nos sejam fornecidos voluntariamente.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">2. Cookies</h2>
          <p>
            Utilizamos cookies para melhorar a experiência de navegação e para fins analíticos. Pode desativar
            os cookies nas definições do seu navegador, mas isto pode afetar a funcionalidade do website.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">3. Links para Terceiros</h2>
          <p>
            O nosso website contém links para websites de terceiros (casinos online). Não somos responsáveis pelas
            práticas de privacidade destes websites. Recomendamos que leia as políticas de privacidade de cada
            website que visitar.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">4. Proteção de Dados</h2>
          <p>
            Implementamos medidas de segurança adequadas para proteger as informações que recolhemos. O nosso
            website utiliza encriptação SSL para garantir a segurança da transmissão de dados.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">5. Os Seus Direitos</h2>
          <p>
            De acordo com o RGPD, tem o direito de aceder, retificar, apagar e portar os seus dados pessoais.
            Para exercer estes direitos, contacte-nos em contacto@jogarcasinoonline.com.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">6. Alterações</h2>
          <p>
            Reservamo-nos o direito de atualizar esta política de privacidade a qualquer momento. As alterações
            entram em vigor imediatamente após a publicação nesta página.
          </p>

          <h2 className="text-lg font-bold text-white pt-4">7. Contacto</h2>
          <p>
            Para questões sobre privacidade, contacte-nos em contacto@jogarcasinoonline.com.
          </p>
        </div>
      </div>
    </div>
  );
}
