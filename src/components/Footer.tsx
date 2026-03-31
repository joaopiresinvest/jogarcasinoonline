import Link from "next/link";
import { siteConfig } from "@/data/admin-config";

const footerLinks = [
  { href: "/", label: "Top Casinos" },
  { href: "/reviews", label: "Reviews" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/sobre-nos", label: "Sobre Nós" },
  { href: "/termos", label: "Termos de Serviço" },
  { href: "/privacidade", label: "Política de Privacidade" },
];

const paymentMethods = ["Multibanco", "MB Way", "Visa", "Mastercard", "Skrill", "Neteller", "Bitcoin"];

export default function Footer() {
  return (
    <footer className="bg-[#050510] border-t border-amber-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🎰</span>
              <span className="text-lg font-bold bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
                JogarCasinoOnline
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              O seu guia de confiança para os melhores casinos online em Portugal.
              Comparamos bónus, métodos de pagamento e experiências de jogo para o ajudar a fazer a melhor escolha.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsible Gaming */}
          <div>
            <h3 className="text-white font-semibold mb-4">Jogo Responsável</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">+18</span>
                <span className="text-gray-400 text-sm">Apenas para maiores de 18 anos</span>
              </div>
              <p className="text-gray-400 text-sm">
                Linha de Apoio ao Jogador: <a href="tel:1413" className="text-amber-400 hover:underline">1413</a>
              </p>
              <div className="flex flex-wrap gap-3 mt-3">
                {siteConfig.responsibleGaming.organizations.map((org) => (
                  <a
                    key={org.name}
                    href={org.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-500 hover:text-amber-400 transition-colors border border-gray-700 rounded px-2 py-1"
                  >
                    {org.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="border-t border-gray-800 pt-6 mb-6">
          <h4 className="text-gray-500 text-xs uppercase tracking-wider mb-3">Métodos de Pagamento Aceites</h4>
          <div className="flex flex-wrap gap-3">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="bg-gray-800/50 text-gray-400 text-xs px-3 py-1.5 rounded border border-gray-700"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="border-t border-gray-800 pt-6">
          <p className="text-gray-500 text-xs leading-relaxed mb-4">
            {siteConfig.disclaimer} Os jogos de casino envolvem risco. Jogue apenas com dinheiro que pode dar-se ao luxo de perder.
            Se sentir que o jogo está a afetar a sua vida, contacte a Linha de Apoio ao Jogador: 1413.
            Este site contém links de afiliados. Podemos receber uma comissão quando se regista através dos nossos links.
          </p>
          <p className="text-gray-600 text-xs">
            Copyright {siteConfig.currentYear} © {siteConfig.domain} TODOS OS DIREITOS RESERVADOS
          </p>
        </div>
      </div>
    </footer>
  );
}
