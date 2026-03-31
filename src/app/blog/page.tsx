import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/data/blog-posts";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Blog - Guias e Notícias sobre Casinos Online",
  description: "Guias, dicas e notícias sobre casinos online em Portugal. Aprenda sobre bónus, métodos de pagamento, estratégias e jogo responsável.",
  alternates: { canonical: "https://www.jogarcasinoonline.com/blog" },
};

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Blog" }]} />
      <div className="py-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">Blog</h1>
        <p className="text-gray-400 max-w-2xl mb-8">
          Guias, dicas e notícias sobre casinos online em Portugal. Mantenha-se informado sobre os melhores bónus,
          métodos de pagamento e estratégias de jogo.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
        {blogPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group bg-[#0f0f2e] border border-amber-500/10 rounded-xl overflow-hidden hover:border-amber-500/30 transition-all"
          >
            <div className="h-48 bg-gradient-to-br from-amber-500/10 to-purple-500/10 flex items-center justify-center">
              <span className="text-5xl opacity-50">📝</span>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-amber-500/10 text-amber-400 text-xs px-2 py-0.5 rounded">{post.category}</span>
                <span className="text-gray-500 text-xs">{post.readTime}</span>
              </div>
              <h2 className="text-white font-bold mb-2 group-hover:text-amber-400 transition-colors line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-400 text-sm line-clamp-3">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-gray-500 text-xs">
                  {new Date(post.date).toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" })}
                </span>
                <span className="text-amber-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                  Ler mais →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
