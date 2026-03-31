import type { Metadata } from "next";
import { faqItems } from "@/data/casinos";
import FAQSection from "@/components/FAQSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import { generateFAQSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Perguntas Frequentes sobre Casinos Online em Portugal",
  description: "Respostas às perguntas mais comuns sobre casinos online em Portugal: legalidade, bónus, métodos de pagamento, levantamentos e jogo responsável.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/faq" },
};

export default function FAQPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFAQSchema(faqItems)) }}
      />
      <Breadcrumbs items={[{ label: "FAQ" }]} />
      <div className="py-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white text-center mb-4">
          Perguntas Frequentes
        </h1>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-8">
          Encontre respostas às perguntas mais comuns sobre casinos online em Portugal,
          incluindo informações sobre bónus, métodos de pagamento e jogo responsável.
        </p>
      </div>
      <FAQSection items={faqItems} title="" />
    </div>
  );
}
