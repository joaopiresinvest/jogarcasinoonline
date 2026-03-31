"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface CasinoForm {
  id: string;
  name: string;
  slug: string;
  rating: number;
  votes: number;
  welcomeBonus: string;
  bonusDescription: string;
  freeSpins: string;
  minDeposit: string;
  wagering: string;
  bonusCode: string;
  features: string;
  paymentMethods: string;
  gameProviders: string;
  pros: string;
  cons: string;
  affiliateLink: string;
  rank: number;
  isNew: boolean;
}

const emptyCasino: CasinoForm = {
  id: "", name: "", slug: "", rating: 95, votes: 3000,
  welcomeBonus: "", bonusDescription: "", freeSpins: "", minDeposit: "€20", wagering: "35x", bonusCode: "",
  features: "", paymentMethods: "Multibanco, MB Way, Visa, Mastercard, Skrill, Neteller, Criptomoedas",
  gameProviders: "Pragmatic Play, Evolution Gaming, NetEnt, Play'n GO, BGaming",
  pros: "", cons: "", affiliateLink: "", rank: 1, isNew: true,
};

function casinosToFileContent(casinos: CasinoForm[]): string {
  const casinoEntries = casinos.map((c) => `  {
    id: "${c.id}",
    name: "${c.name}",
    slug: "${c.slug}",
    logo: "/images/casinos/${c.slug}.png",
    rating: ${c.rating},
    votes: ${c.votes},
    bonus: {
      welcome: "${c.welcomeBonus}",
      description: "${c.bonusDescription}",
      freeSpins: "${c.freeSpins}",
      minDeposit: "${c.minDeposit}",
      wagering: "${c.wagering}",
      code: ${c.bonusCode ? `"${c.bonusCode}"` : "undefined"},
    },
    features: [${c.features.split(",").map((f) => `"${f.trim()}"`).join(", ")}],
    paymentMethods: [${c.paymentMethods.split(",").map((f) => `"${f.trim()}"`).join(", ")}],
    gameProviders: [${c.gameProviders.split(",").map((f) => `"${f.trim()}"`).join(", ")}],
    pros: [${c.pros.split("\n").filter(Boolean).map((f) => `"${f.trim()}"`).join(", ")}],
    cons: [${c.cons.split("\n").filter(Boolean).map((f) => `"${f.trim()}"`).join(", ")}],
    affiliateLink: "${c.affiliateLink}",
    rank: ${c.rank},
    isNew: ${c.isNew},
    reviewSlug: "${c.slug}-review",
  }`).join(",\n");

  return `export interface Casino {
  id: string;
  name: string;
  slug: string;
  logo: string;
  rating: number;
  votes: number;
  bonus: {
    welcome: string;
    description: string;
    freeSpins: string;
    minDeposit: string;
    wagering: string;
    code?: string;
  };
  features: string[];
  paymentMethods: string[];
  gameProviders: string[];
  pros: string[];
  cons: string[];
  affiliateLink: string;
  rank: number;
  isNew: boolean;
  reviewSlug: string;
}

export const casinos: Casino[] = [
${casinoEntries}
];

export const paymentMethodIcons: Record<string, string> = {
  "Multibanco": "💳",
  "MB Way": "📱",
  "Visa": "💳",
  "Mastercard": "💳",
  "Skrill": "💰",
  "Neteller": "💰",
  "Revolut": "🔄",
  "Criptomoedas": "₿",
  "Bitcoin": "₿",
  "Tether": "₿",
  "Transferência SEPA": "🏦",
};

export const faqItems = [
  {
    question: "Os casinos online são legais em Portugal?",
    answer: "Sim, os casinos online são legais em Portugal desde que sejam licenciados pelo SRIJ (Serviço de Regulação e Inspeção de Jogos). Todos os casinos que recomendamos passam por uma análise rigorosa para garantir que operam de forma legal e segura."
  },
  {
    question: "Qual é o melhor bónus de casino online em Portugal?",
    answer: "Atualmente, o Casina oferece o bónus mais generoso com 300% até €2.000 + 300 rodadas grátis. No entanto, o melhor bónus depende das suas preferências pessoais - alguns jogadores preferem bónus com requisitos de aposta mais baixos."
  },
  {
    question: "Como posso depositar usando Multibanco ou MB Way?",
    answer: "A maioria dos casinos que recomendamos aceita Multibanco e MB Way. Basta selecionar o método de pagamento no casino, introduzir o montante desejado e seguir as instruções. Os depósitos via MB Way são geralmente instantâneos, enquanto o Multibanco pode demorar até 24 horas."
  },
  {
    question: "Quanto tempo demora a levantar os meus ganhos?",
    answer: "O tempo de levantamento varia conforme o método escolhido. MB Way e e-wallets como Skrill são os mais rápidos (até 24h). Transferências bancárias podem demorar 1-3 dias úteis. Criptomoedas são processadas em 15-30 minutos após aprovação."
  },
  {
    question: "O que são requisitos de aposta (wagering)?",
    answer: "Os requisitos de aposta indicam quantas vezes precisa de apostar o valor do bónus antes de poder levantar os ganhos. Por exemplo, um bónus de €100 com requisito 35x significa que precisa de apostar €3.500 antes de poder levantar."
  },
  {
    question: "Posso jogar no telemóvel?",
    answer: "Sim! Todos os casinos que recomendamos são totalmente otimizados para dispositivos móveis. A maioria funciona diretamente no navegador do telemóvel, e alguns oferecem aplicações dedicadas para iOS e Android."
  },
  {
    question: "Como escolhemos os melhores casinos?",
    answer: "A nossa equipa avalia cada casino com base em critérios rigorosos: licenciamento e segurança, variedade de jogos, qualidade dos bónus, métodos de pagamento (especialmente os preferidos em Portugal como Multibanco e MB Way), velocidade de levantamentos e qualidade do suporte ao cliente."
  },
  {
    question: "Existe algum bónus sem depósito disponível?",
    answer: "Sim! Alguns casinos oferecem bónus sem depósito. O MagneticSlots oferece 50 rodadas grátis com o código MAGNET50, e o Corgibet oferece 10 rodadas grátis com o código 10BLITZ1 - ambos sem necessidade de depósito."
  }
];
`;
}

export default function AdminCasinosPage() {
  const [casinos, setCasinos] = useState<CasinoForm[]>([]);
  const [editing, setEditing] = useState<CasinoForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");

  useEffect(() => {
    import("@/data/casinos").then((mod) => {
      setCasinos(mod.casinos.map((c: any) => ({
        id: c.id, name: c.name, slug: c.slug, rating: c.rating, votes: c.votes,
        welcomeBonus: c.bonus.welcome, bonusDescription: c.bonus.description,
        freeSpins: c.bonus.freeSpins, minDeposit: c.bonus.minDeposit,
        wagering: c.bonus.wagering, bonusCode: c.bonus.code || "",
        features: c.features.join(", "), paymentMethods: c.paymentMethods.join(", "),
        gameProviders: c.gameProviders.join(", "), pros: c.pros.join("\n"),
        cons: c.cons.join("\n"), affiliateLink: c.affiliateLink,
        rank: c.rank, isNew: c.isNew,
      })));
    });
  }, []);

  const showMessage = (msg: string, type: "success" | "error" = "success") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(""), 5000);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const content = casinosToFileContent(casinos);
      const res = await fetch("/api/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filePath: "src/data/casinos.ts",
          content,
          message: "Admin: atualizar lista de casinos",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        showMessage(`Guardado com sucesso! Commit: ${data.commit}. O Railway vai fazer redeploy em 1-2 min.`);
      } else {
        showMessage(data.error || "Erro ao guardar", "error");
      }
    } catch {
      showMessage("Erro de ligação", "error");
    }
    setSaving(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Tens a certeza que queres remover este casino?")) {
      setCasinos(casinos.filter((c) => c.id !== id));
    }
  };

  const handleAdd = () => {
    setEditing({ ...emptyCasino, id: `casino-${Date.now()}`, rank: casinos.length + 1 });
  };

  const handleEditSave = () => {
    if (!editing) return;
    const exists = casinos.find((c) => c.id === editing.id);
    if (exists) {
      setCasinos(casinos.map((c) => (c.id === editing.id ? editing : c)));
    } else {
      setCasinos([...casinos, editing]);
    }
    setEditing(null);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newList = [...casinos];
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    newList.forEach((c, i) => (c.rank = i + 1));
    setCasinos(newList);
  };

  const moveDown = (index: number) => {
    if (index === casinos.length - 1) return;
    const newList = [...casinos];
    [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
    newList.forEach((c, i) => (c.rank = i + 1));
    setCasinos(newList);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <header className="bg-[#0f0f2e] border-b border-amber-500/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-gray-400 hover:text-white">← Voltar</Link>
            <h1 className="text-lg font-bold text-white">Gerir Casinos</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={handleAdd} className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              + Adicionar Casino
            </button>
            <button onClick={handleSave} disabled={saving} className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black px-4 py-2 rounded-lg text-sm font-bold transition-all disabled:opacity-50">
              {saving ? "A guardar..." : "Guardar no GitHub"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {message && (
          <div className={`${messageType === "success" ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"} border p-4 rounded-lg mb-6`}>
            {message}
          </div>
        )}

        {/* Casino List */}
        <div className="space-y-3">
          {casinos.map((casino, index) => (
            <div key={casino.id} className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-4 flex items-center gap-4">
              <div className="flex flex-col gap-1">
                <button onClick={() => moveUp(index)} className="text-gray-500 hover:text-white text-xs">▲</button>
                <span className="text-amber-400 font-bold text-center">#{index + 1}</span>
                <button onClick={() => moveDown(index)} className="text-gray-500 hover:text-white text-xs">▼</button>
              </div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center text-lg font-bold text-amber-400 border border-amber-500/20">
                {casino.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold">{casino.name}</h3>
                  {casino.isNew && <span className="bg-green-500/20 text-green-400 text-[10px] px-1.5 py-0.5 rounded">NOVO</span>}
                </div>
                <p className="text-gray-400 text-sm">{casino.welcomeBonus} + {casino.freeSpins}</p>
              </div>
              <div className="text-center">
                <p className="text-amber-400 font-bold">{casino.rating}/100</p>
                <p className="text-gray-500 text-xs">{casino.votes} votos</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing({ ...casino })} className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 px-3 py-1.5 rounded text-sm transition-colors">
                  Editar
                </button>
                <button onClick={() => handleDelete(casino.id)} className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-3 py-1.5 rounded text-sm transition-colors">
                  Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        {casinos.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <p>Nenhum casino registado. Clica em "Adicionar Casino" para começar.</p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f0f2e] border border-amber-500/20 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">{editing.name ? `Editar ${editing.name}` : "Novo Casino"}</h2>
              <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-white text-2xl">×</button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Nome</label>
                <input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, "-"), id: e.target.value.toLowerCase().replace(/\s+/g, "") })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Link de Afiliado</label>
                <input value={editing.affiliateLink} onChange={(e) => setEditing({ ...editing, affiliateLink: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Bónus de Boas-Vindas</label>
                <input value={editing.welcomeBonus} onChange={(e) => setEditing({ ...editing, welcomeBonus: e.target.value })} placeholder="ex: 300% até €2.000" className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rodadas Grátis</label>
                <input value={editing.freeSpins} onChange={(e) => setEditing({ ...editing, freeSpins: e.target.value })} placeholder="ex: 300 Rodadas Grátis" className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Depósito Mínimo</label>
                <input value={editing.minDeposit} onChange={(e) => setEditing({ ...editing, minDeposit: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Wagering</label>
                <input value={editing.wagering} onChange={(e) => setEditing({ ...editing, wagering: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Rating (0-100)</label>
                <input type="number" value={editing.rating} onChange={(e) => setEditing({ ...editing, rating: parseInt(e.target.value) || 0 })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Votos</label>
                <input type="number" value={editing.votes} onChange={(e) => setEditing({ ...editing, votes: parseInt(e.target.value) || 0 })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Código Bónus (opcional)</label>
                <input value={editing.bonusCode} onChange={(e) => setEditing({ ...editing, bonusCode: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div className="flex items-center gap-2 pt-6">
                <input type="checkbox" checked={editing.isNew} onChange={(e) => setEditing({ ...editing, isNew: e.target.checked })} id="isNew" className="accent-amber-500" />
                <label htmlFor="isNew" className="text-gray-400 text-sm">Marcar como NOVO</label>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-gray-400 text-sm mb-1">Descrição do Bónus</label>
              <textarea value={editing.bonusDescription} onChange={(e) => setEditing({ ...editing, bonusDescription: e.target.value })} rows={2} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
            </div>
            <div className="mt-4">
              <label className="block text-gray-400 text-sm mb-1">Features (separadas por vírgula)</label>
              <input value={editing.features} onChange={(e) => setEditing({ ...editing, features: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
            </div>
            <div className="mt-4">
              <label className="block text-gray-400 text-sm mb-1">Métodos de Pagamento (separados por vírgula)</label>
              <input value={editing.paymentMethods} onChange={(e) => setEditing({ ...editing, paymentMethods: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
            </div>
            <div className="mt-4">
              <label className="block text-gray-400 text-sm mb-1">Fornecedores de Jogos (separados por vírgula)</label>
              <input value={editing.gameProviders} onChange={(e) => setEditing({ ...editing, gameProviders: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Prós (um por linha)</label>
                <textarea value={editing.pros} onChange={(e) => setEditing({ ...editing, pros: e.target.value })} rows={4} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Contras (um por linha)</label>
                <textarea value={editing.cons} onChange={(e) => setEditing({ ...editing, cons: e.target.value })} rows={4} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
              <button onClick={() => setEditing(null)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancelar</button>
              <button onClick={handleEditSave} className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold px-6 py-2 rounded-lg">Guardar Casino</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
