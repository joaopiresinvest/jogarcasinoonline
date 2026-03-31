"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminSettingsPage() {
  const [config, setConfig] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    import("@/data/admin-config").then((mod) => setConfig({ ...mod.siteConfig }));
  }, []);

  const handleSave = async () => {
    if (!config) return;
    setSaving(true);
    try {
      const content = `// Simple JSON-based CMS configuration
// Edit this file to manage site content easily

export const siteConfig = ${JSON.stringify(config, null, 2).replace(/"([^"]+)":/g, '$1:').replace(/"/g, '"')};
`;
      const res = await fetch("/api/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath: "src/data/admin-config.ts", content, message: "Admin: atualizar configurações" }),
      });
      const data = await res.json();
      if (res.ok) setMessage(`Guardado! Commit: ${data.commit}`);
      else setMessage(data.error || "Erro");
    } catch { setMessage("Erro"); }
    setSaving(false);
    setTimeout(() => setMessage(""), 5000);
  };

  if (!config) return <div className="min-h-screen bg-[#0a0a1a] flex items-center justify-center text-gray-400">A carregar...</div>;

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <header className="bg-[#0f0f2e] border-b border-amber-500/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-gray-400 hover:text-white">← Voltar</Link>
            <h1 className="text-lg font-bold text-white">Configurações</h1>
          </div>
          <button onClick={handleSave} disabled={saving} className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50">
            {saving ? "A guardar..." : "Guardar no GitHub"}
          </button>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {message && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg mb-6">{message}</div>}

        <div className="space-y-6">
          <div className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6">
            <h2 className="text-white font-bold mb-4">Geral</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Nome do Site</label>
                <input value={config.siteName} onChange={(e) => setConfig({ ...config, siteName: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Domínio</label>
                <input value={config.domain} onChange={(e) => setConfig({ ...config, domain: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Email de Contacto</label>
                <input value={config.contactEmail} onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Mês/Ano Atual</label>
                <div className="flex gap-2">
                  <input value={config.currentMonth} onChange={(e) => setConfig({ ...config, currentMonth: e.target.value })} className="flex-1 bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                  <input type="number" value={config.currentYear} onChange={(e) => setConfig({ ...config, currentYear: parseInt(e.target.value) })} className="w-24 bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6">
            <h2 className="text-white font-bold mb-4">SEO</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Título Default</label>
                <input value={config.defaultTitle} onChange={(e) => setConfig({ ...config, defaultTitle: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Descrição Default</label>
                <textarea value={config.defaultDescription} onChange={(e) => setConfig({ ...config, defaultDescription: e.target.value })} rows={2} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
              </div>
            </div>
          </div>

          <div className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6">
            <h2 className="text-white font-bold mb-4">Disclaimer</h2>
            <textarea value={config.disclaimer} onChange={(e) => setConfig({ ...config, disclaimer: e.target.value })} rows={2} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
