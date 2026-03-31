"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface FAQItem { question: string; answer: string; }

export default function AdminFAQPage() {
  const [items, setItems] = useState<FAQItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    import("@/data/casinos").then((mod) => setItems([...mod.faqItems]));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // We need to get the current casinos.ts file and update just the FAQ section
      const res = await fetch("/api/github?file=src/data/casinos.ts");
      if (!res.ok) { setMessage("Erro ao ler ficheiro"); setSaving(false); return; }
      const { content: fileContent } = await res.json();

      // Replace the faqItems array in the file
      const faqString = items.map((item) => `  {
    question: "${item.question.replace(/"/g, '\\"')}",
    answer: "${item.answer.replace(/"/g, '\\"')}"
  }`).join(",\n");

      const newContent = fileContent.replace(
        /export const faqItems = \[[\s\S]*?\];/,
        `export const faqItems = [\n${faqString}\n];`
      );

      const saveRes = await fetch("/api/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath: "src/data/casinos.ts", content: newContent, message: "Admin: atualizar FAQ" }),
      });
      const data = await saveRes.json();
      if (saveRes.ok) setMessage(`Guardado! Commit: ${data.commit}`);
      else setMessage(data.error || "Erro");
    } catch { setMessage("Erro de ligação"); }
    setSaving(false);
    setTimeout(() => setMessage(""), 5000);
  };

  const updateItem = (index: number, field: keyof FAQItem, value: string) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <header className="bg-[#0f0f2e] border-b border-amber-500/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-gray-400 hover:text-white">← Voltar</Link>
            <h1 className="text-lg font-bold text-white">Gerir FAQ</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setItems([...items, { question: "", answer: "" }])} className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium">+ Nova Pergunta</button>
            <button onClick={handleSave} disabled={saving} className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50">
              {saving ? "A guardar..." : "Guardar no GitHub"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {message && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg mb-6">{message}</div>}

        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-4">
              <div className="flex items-start justify-between gap-4 mb-3">
                <span className="text-amber-400 font-bold shrink-0">#{index + 1}</span>
                <button onClick={() => setItems(items.filter((_, i) => i !== index))} className="text-red-400 hover:text-red-300 text-sm shrink-0">Remover</button>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-gray-400 text-xs mb-1">Pergunta</label>
                  <input value={item.question} onChange={(e) => updateItem(index, "question", e.target.value)} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-400 text-xs mb-1">Resposta</label>
                  <textarea value={item.answer} onChange={(e) => updateItem(index, "answer", e.target.value)} rows={3} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
