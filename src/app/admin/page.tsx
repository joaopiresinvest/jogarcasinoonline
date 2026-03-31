"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface DashboardData {
  casinos: number;
  blogPosts: number;
  faqItems: number;
}

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        onLogin();
      } else {
        setError("Password incorreta");
      }
    } catch {
      setError("Erro de ligação");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a1a]">
      <form onSubmit={handleSubmit} className="bg-[#0f0f2e] border border-amber-500/20 rounded-xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-3xl">🎰</span>
          <h1 className="text-xl font-bold text-white mt-2">Admin Panel</h1>
          <p className="text-gray-400 text-sm">JogarCasinoOnline</p>
        </div>
        {error && <p className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-lg mb-4">{error}</p>}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password de admin"
          className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-amber-500 focus:outline-none mb-4"
          autoFocus
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black font-bold py-3 rounded-lg transition-all disabled:opacity-50"
        >
          {loading ? "A entrar..." : "Entrar"}
        </button>
      </form>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState<DashboardData | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    // Load stats from imported data
    import("@/data/casinos").then((mod) => {
      import("@/data/blog-posts").then((blogMod) => {
        setStats({
          casinos: mod.casinos.length,
          blogPosts: blogMod.blogPosts.length,
          faqItems: mod.faqItems.length,
        });
      });
    });
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    window.location.reload();
  };

  const menuItems = [
    { href: "/admin/casinos", icon: "🎰", label: "Casinos", desc: `${stats?.casinos || 0} casinos registados`, color: "from-amber-500/20 to-amber-600/10" },
    { href: "/admin/blog", icon: "📝", label: "Blog Posts", desc: `${stats?.blogPosts || 0} artigos publicados`, color: "from-blue-500/20 to-blue-600/10" },
    { href: "/admin/faq", icon: "❓", label: "FAQ", desc: `${stats?.faqItems || 0} perguntas frequentes`, color: "from-green-500/20 to-green-600/10" },
    { href: "/admin/settings", icon: "⚙️", label: "Configurações", desc: "Nome, SEO, disclaimers", color: "from-purple-500/20 to-purple-600/10" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      {/* Header */}
      <header className="bg-[#0f0f2e] border-b border-amber-500/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎰</span>
            <div>
              <h1 className="text-lg font-bold text-white">Admin Panel</h1>
              <p className="text-gray-400 text-xs">jogarcasinoonline.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" target="_blank" className="text-gray-400 hover:text-amber-400 text-sm transition-colors">
              Ver site →
            </Link>
            <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 text-sm transition-colors">
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <h2 className="text-2xl font-bold text-white mb-6">Dashboard</h2>

        {message && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg mb-6">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`bg-gradient-to-br ${item.color} border border-white/10 rounded-xl p-6 hover:border-amber-500/30 transition-all group`}
            >
              <span className="text-3xl block mb-3">{item.icon}</span>
              <h3 className="text-white font-bold group-hover:text-amber-400 transition-colors">{item.label}</h3>
              <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
            </Link>
          ))}
        </div>

        {/* Quick Info */}
        <div className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-6">
          <h3 className="text-white font-bold mb-3">Como funciona</h3>
          <div className="text-gray-400 text-sm space-y-2">
            <p>1. Edita os dados (casinos, blog posts, FAQ, configurações) neste painel.</p>
            <p>2. Ao guardar, as alterações são enviadas diretamente para o GitHub.</p>
            <p>3. O Railway deteta a alteração e faz redeploy automático (1-2 minutos).</p>
            <p>4. O site fica atualizado sem precisares de tocar em código!</p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Site online: jogarcasinoonline-production.up.railway.app
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if already authenticated by trying to access a protected endpoint
    fetch("/api/github?file=package.json")
      .then((res) => {
        setAuthenticated(res.ok);
        setChecking(false);
      })
      .catch(() => setChecking(false));
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a1a]">
        <p className="text-gray-400">A verificar sessão...</p>
      </div>
    );
  }

  return authenticated ? <Dashboard /> : <LoginForm onLogin={() => setAuthenticated(true)} />;
}
