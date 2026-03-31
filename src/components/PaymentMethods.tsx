const methods = [
  { name: "Multibanco", icon: "🏧", desc: "Referência Multibanco" },
  { name: "MB Way", icon: "📱", desc: "Pagamento instantâneo" },
  { name: "Visa", icon: "💳", desc: "Cartão de crédito/débito" },
  { name: "Mastercard", icon: "💳", desc: "Cartão de crédito/débito" },
  { name: "Skrill", icon: "💰", desc: "Carteira digital" },
  { name: "Neteller", icon: "💰", desc: "Carteira digital" },
  { name: "Criptomoedas", icon: "₿", desc: "Bitcoin, Tether, etc." },
  { name: "Transferência SEPA", icon: "🏦", desc: "Transferência bancária" },
];

export default function PaymentMethods() {
  return (
    <section className="py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 text-center">
        Métodos de Pagamento
      </h2>
      <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
        Deposite e levante usando os métodos de pagamento mais populares em Portugal, incluindo Multibanco e MB Way.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {methods.map((method) => (
          <div
            key={method.name}
            className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-4 text-center hover:border-amber-500/30 transition-colors"
          >
            <span className="text-3xl block mb-2">{method.icon}</span>
            <p className="text-white font-medium text-sm">{method.name}</p>
            <p className="text-gray-500 text-xs mt-1">{method.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
