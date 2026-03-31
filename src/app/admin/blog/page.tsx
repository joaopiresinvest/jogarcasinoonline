"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

interface BlogForm {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

function blogToFileContent(posts: BlogForm[]): string {
  const entries = posts.map((p) => `  {
    id: "${p.id}",
    slug: "${p.slug}",
    title: "${p.title.replace(/"/g, '\\"')}",
    excerpt: "${p.excerpt.replace(/"/g, '\\"')}",
    content: \`${p.content.replace(/`/g, "\\`")}\`,
    author: "${p.author}",
    date: "${p.date}",
    category: "${p.category}",
    image: "${p.image}",
    readTime: "${p.readTime}",
  }`).join(",\n");

  return `export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
${entries}
];
`;
}

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<BlogForm[]>([]);
  const [editing, setEditing] = useState<BlogForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    import("@/data/blog-posts").then((mod) => {
      setPosts(mod.blogPosts.map((p: any) => ({ ...p })));
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const content = blogToFileContent(posts);
      const res = await fetch("/api/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath: "src/data/blog-posts.ts", content, message: "Admin: atualizar blog posts" }),
      });
      const data = await res.json();
      if (res.ok) setMessage(`Guardado! Commit: ${data.commit}`);
      else setMessage(data.error || "Erro");
    } catch { setMessage("Erro de ligação"); }
    setSaving(false);
    setTimeout(() => setMessage(""), 5000);
  };

  const handleAdd = () => {
    setEditing({
      id: `${Date.now()}`, slug: "", title: "", excerpt: "", content: "",
      author: "Equipa JogarCasinoOnline", date: new Date().toISOString().split("T")[0],
      category: "Guias", image: "/images/blog/new-post.jpg", readTime: "5 min",
    });
  };

  const handleEditSave = () => {
    if (!editing) return;
    const exists = posts.find((p) => p.id === editing.id);
    if (exists) setPosts(posts.map((p) => (p.id === editing.id ? editing : p)));
    else setPosts([...posts, editing]);
    setEditing(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      <header className="bg-[#0f0f2e] border-b border-amber-500/20 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="text-gray-400 hover:text-white">← Voltar</Link>
            <h1 className="text-lg font-bold text-white">Gerir Blog</h1>
          </div>
          <div className="flex gap-3">
            <button onClick={handleAdd} className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium">+ Novo Artigo</button>
            <button onClick={handleSave} disabled={saving} className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50">
              {saving ? "A guardar..." : "Guardar no GitHub"}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-6">
        {message && <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-lg mb-6">{message}</div>}

        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="bg-[#0f0f2e] border border-amber-500/10 rounded-xl p-4 flex items-center gap-4">
              <span className="text-3xl">📝</span>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold">{post.title}</h3>
                <p className="text-gray-400 text-sm">{post.category} · {post.date} · {post.readTime}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing({ ...post })} className="bg-blue-500/20 text-blue-400 px-3 py-1.5 rounded text-sm">Editar</button>
                <button onClick={() => setPosts(posts.filter((p) => p.id !== post.id))} className="bg-red-500/20 text-red-400 px-3 py-1.5 rounded text-sm">Remover</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#0f0f2e] border border-amber-500/20 rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">{editing.title ? "Editar Artigo" : "Novo Artigo"}</h2>
              <button onClick={() => setEditing(null)} className="text-gray-400 hover:text-white text-2xl">×</button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-1">Título</label>
                <input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value, slug: e.target.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-+$/g, "") })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Categoria</label>
                  <input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Data</label>
                  <input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-1">Tempo de leitura</label>
                  <input value={editing.readTime} onChange={(e) => setEditing({ ...editing, readTime: e.target.value })} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Resumo</label>
                <textarea value={editing.excerpt} onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })} rows={2} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm focus:border-amber-500 focus:outline-none resize-none" />
              </div>
              <div>
                <label className="block text-gray-400 text-sm mb-1">Conteúdo (HTML)</label>
                <textarea value={editing.content} onChange={(e) => setEditing({ ...editing, content: e.target.value })} rows={10} className="w-full bg-[#1a1a3e] border border-gray-700 rounded-lg px-3 py-2 text-white text-sm font-mono focus:border-amber-500 focus:outline-none resize-none" />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
              <button onClick={() => setEditing(null)} className="px-4 py-2 text-gray-400">Cancelar</button>
              <button onClick={handleEditSave} className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold px-6 py-2 rounded-lg">Guardar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
