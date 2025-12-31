import { Button } from "@/components/ui/button";
import { ArrowRight, Hammer, HardHat, MapPin } from "lucide-react";
import { Link } from "wouter";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1A1A2E] text-white font-['Montserrat'] relative overflow-hidden">
      <SEO 
        title="Construtora Especialista em Light Steel Frame no Piauí"
        description="A Versato Steel Frame é referência em construção a seco no Piauí. Obras rápidas, limpas e sustentáveis com tecnologia Light Steel Framing. Conheça nossos projetos."
      />
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('/bg_versato_dark_01(1).png')] bg-repeat"></div>
      
      {/* Navbar */}
      <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <img src="/VST-logo@2x.png" alt="Versato Steel Frame" className="h-12 object-contain" />
        <div className="hidden md:flex gap-6">
          <Link href="/galeria">
            <Button variant="ghost" className="text-white hover:text-[#0066CC] hover:bg-white/10">
              Obras Executadas
            </Button>
          </Link>
          <Link href="/blog">
            <Button variant="ghost" className="text-white hover:text-[#0066CC] hover:bg-white/10">
              Blog
            </Button>
          </Link>
          <Link href="/proposta-teresina">
            <Button variant="ghost" className="text-white hover:text-[#0066CC] hover:bg-white/10">
              Área do Cliente
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 container mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 bg-[#0066CC]/20 text-[#0066CC] px-4 py-2 rounded-full mb-8 border border-[#0066CC]/30 backdrop-blur-sm">
          <HardHat className="w-4 h-4" />
          <span className="text-sm font-semibold tracking-wide">SITE EM CONSTRUÇÃO</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          O Futuro da Construção <br />
          <span className="text-[#0066CC]">Chegou ao Piauí</span>
        </h1>

        <p className="text-xl text-gray-300 max-w-2xl mb-12 leading-relaxed">
          Especialistas em Light Steel Framing. Transformamos projetos em realidade com precisão, agilidade e sustentabilidade.
        </p>

        <div className="flex flex-col md:flex-row gap-4 w-full max-w-md mx-auto">
          <Link href="/galeria" className="w-full">
            <Button className="w-full h-14 text-lg bg-[#0066CC] hover:bg-[#0052a3] text-white rounded-lg shadow-lg shadow-[#0066CC]/20 transition-all hover:scale-105">
              Ver Obras Executadas
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>

        {/* Illustrative Image */}
        <div className="mt-20 w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] via-transparent to-transparent opacity-60 z-10"></div>
          <img 
            src="/images/casacor_01.png" 
            alt="Obra Versato Steel Frame" 
            className="w-full h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              e.currentTarget.src = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2000&auto=format&fit=crop";
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 p-8 z-20 text-left">
            <div className="flex items-center gap-2 text-[#0066CC] mb-2">
              <Hammer className="w-5 h-5" />
              <span className="font-bold tracking-wider text-sm uppercase">Tecnologia LSF</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Excelência em cada detalhe construtivo</h3>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="relative z-10 border-t border-white/10 bg-[#1A1A2E]/50 backdrop-blur-md">
        <div className="container mx-auto px-6 py-12">
          <div className="grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
            <div>
              <img src="/VST-logo@2x.png" alt="Versato" className="h-8 object-contain mb-4 mx-auto md:mx-0 opacity-80" />
              <p className="text-gray-400 text-sm">
                Versato Construtora LTDA <br />
                CNPJ: 46.737.050/0001-57
              </p>
            </div>
            
            <div className="flex flex-col items-center justify-center gap-2 text-gray-400 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#0066CC]" />
                <span>Av. Jóquei Clube, 2150 - Sala 04</span>
              </div>
              <span>Jóquei, Teresina - PI, 64049-240</span>
            </div>

            <div className="text-gray-400 text-sm md:text-right">
              <p>© 2025 Versato Steel Frame.</p>
              <p>Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  );
}
