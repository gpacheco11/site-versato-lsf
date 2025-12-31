import { SectionHeader } from "@/components/SectionHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, User } from "lucide-react";
import { Link } from "wouter";

const posts = [
  {
    id: "vantagens-steel-frame",
    title: "5 Vantagens do Steel Frame que Você Precisa Conhecer",
    excerpt: "Descubra por que o Light Steel Frame está revolucionando a construção civil com rapidez, sustentabilidade e eficiência térmica.",
    date: "15 Jan 2025",
    author: "Eng. Gabriel Pacheco",
    image: "/bg-dark.png", // Placeholder
    category: "Tecnologia"
  }
];

export default function Blog() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <SEO 
        title="Blog Versato - Notícias e Artigos sobre Steel Frame"
        description="Fique por dentro das novidades sobre construção a seco, Light Steel Frame e engenharia moderna no blog da Versato."
      />
      <WhatsAppButton />
      
      {/* Header */}
      <header className="bg-[#1A1A2E] text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-dark.png')] opacity-40 bg-cover bg-center" />
        <div className="container relative z-10">
          <div className="flex justify-between items-center mb-6">
            <Link href="/">
              <img src="/logo-white.png" alt="Versato" className="h-12 cursor-pointer" />
            </Link>
            <Link href="/">
              <Button variant="ghost" className="text-white hover:bg-white/10">Voltar para Home</Button>
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Blog Versato
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Conteúdo técnico e novidades sobre o futuro da construção civil.
          </p>
        </div>
      </header>

      {/* Blog Grid */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-light.png')] opacity-40 bg-cover bg-center pointer-events-none" />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group cursor-pointer h-full flex flex-col">
                  <div className="h-48 overflow-hidden bg-gray-200 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-[#1A1A2E] flex items-center justify-center text-white/20">
                      <span className="text-2xl font-bold opacity-20">VERSATO</span>
                    </div>
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute top-4 right-4 bg-[#0066CC] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                      {post.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center text-gray-500 text-xs mb-3 gap-4">
                      <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
                      <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {post.author}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 group-hover:text-[#0066CC] transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center text-[#0066CC] font-bold text-sm group-hover:translate-x-2 transition-transform">
                      Ler Artigo Completo <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
