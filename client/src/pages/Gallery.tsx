import { SectionHeader } from "@/components/SectionHeader";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, MapPin } from "lucide-react";
import { Link } from "wouter";

const projects = [
  {
    id: 1,
    title: "Parede Corta-Fogo – Grupo Ibiapina",
    category: "Comercial / Industrial",
    location: "Galpão Comercial",
    image: "/images/obra_corta_fogo.webp", // Placeholder, will use generic if needed
    description: "Parede corta-fogo em LSF com TRRF de 120 min, executada em galpão em operação. A solução evitou escavações e acelerou a regularização junto ao Corpo de Bombeiros.",
    specs: [
      "Altura: 16,5m | Área: 1000m²",
      "TRRF: 120 minutos",
      "Revestimento: Glasroc X + Drywall RF 15mm duplo",
      "Consumo de aço: 12.000kg"
    ]
  },
  {
    id: 2,
    title: "Fachada Externa Hospitalar",
    category: "Saúde / Institucional",
    location: "Vilar Hospital de Olhos",
    image: "/images/hospital_facade.jpg",
    description: "Fachada executada em LSF com placas Glasroc X para minimizar impacto na operação hospitalar. Obra limpa, sem andaimes e com isolamento térmico garantido.",
    specs: [
      "Obra em hospital em funcionamento",
      "Revestimento: Glasroc X + Drywall ST 12.5",
      "Mínima interferência na operação",
      "Resíduos mínimos (Obra Seca)"
    ]
  },
  {
    id: 3,
    title: "Reforma com Ampliação Residencial",
    category: "Residencial",
    location: "Condomínio Alphaville",
    image: "/images/residential_expansion.jpg",
    description: "Ampliação de quarto executada com LSF em residência já habitada. Com laje seca e isolamento duplo, entregou conforto térmico superior sem demolições significativas.",
    specs: [
      "Novo quarto na fachada existente",
      "Sem reforço estrutural em concreto",
      "Isolamento: Lã de vidro 100mm",
      "Revestimento: Glasroc X + Drywall Performa"
    ]
  },
  {
    id: 4,
    title: "Estande CASACOR Piauí",
    category: "Eventos / Comercial",
    location: "CASACOR Piauí",
    image: "/images/casacor_stand.jpg",
    description: "Estande finalizado em apenas 20 dias com acabamento de alto padrão. A placa cimentícia aparente valorizou o conceito industrial do projeto premiado.",
    specs: [
      "Execução: 20 dias",
      "Logística compacta",
      "Acabamento: Placa cimentícia aparente",
      "Projeto premiado"
    ]
  },
  {
    id: 5,
    title: "Mezanino em Ponto Comercial",
    category: "Comercial",
    location: "Restaurante em Teresina",
    image: "/images/mezzanine.jpg",
    description: "Mezanino executado em LSF com perfis de 90mm e laje seca em OSB. Montagem rápida e segura em espaço reduzido, com escada integrada ao sistema.",
    specs: [
      "Estrutura 100% Light Steel Framing",
      "Laje seca em OSB",
      "Mínimo impacto na operação",
      "Escada integrada"
    ]
  },
  {
    id: 6,
    title: "Garagem Anexa Residencial",
    category: "Residencial",
    location: "Condomínio Aldebaran Leste",
    image: "/images/garage_annex.jpg",
    description: "Garagem com balanço estrutural executada em residência habitada. Painéis pré-fabricados garantiram agilidade e limpeza, evitando sujeira na fachada existente.",
    specs: [
      "Perfis de 90 e 140mm",
      "Balanço estrutural arquitetônico",
      "Vedação em Glasroc X",
      "Montagem rápida"
    ]
  }
];

export default function Gallery() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <SEO 
        title="Galeria de Obras Executadas - Versato Steel Frame"
        description="Confira nosso portfólio de obras em Light Steel Frame: fachadas, ampliações, paredes corta-fogo e estruturas comerciais. Qualidade e precisão."
      />
      <WhatsAppButton />
      
      {/* Header */}
      <header className="bg-[#1A1A2E] text-white py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-dark.png')] opacity-40 bg-cover bg-center" />
        <div className="container relative z-10">
          <Link href="/">
            <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 mb-6 pl-0">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para Proposta
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-4">
            Obras Executadas
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Conheça a versatilidade e qualidade técnica da Versato em projetos residenciais, comerciais e industriais.
          </p>
        </div>
      </header>

      {/* Gallery Grid */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-light.png')] opacity-40 bg-cover bg-center pointer-events-none" />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col h-full">
                <div className="h-64 overflow-hidden bg-gray-200 relative">
                  {/* Fallback image logic would go here, using a colored div for now if image fails */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-[#1A1A2E] flex items-center justify-center text-white/20">
                    <span className="text-4xl font-bold opacity-20">VERSATO</span>
                  </div>
                  {/* Actual image tag - using placeholders for now */}
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    onError={(e) => {
                      e.currentTarget.src = "/bg-dark.png"; // Fallback
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-[#0066CC] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {project.category}
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-gray-500 text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1 text-[#0066CC]" />
                    {project.location}
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#1A1A2E] mb-3 group-hover:text-[#0066CC] transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-6 line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto pt-6 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Destaques Técnicos</h4>
                    <ul className="space-y-2">
                      {project.specs.map((spec, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-700">
                          <Check className="w-4 h-4 text-[#0066CC] mr-2 shrink-0 mt-0.5" />
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-[#0066CC] py-16 text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">Quer ver essa qualidade na sua obra?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Agende uma visita técnica ou fale agora mesmo com nossa equipe de engenharia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/5586998617153?text=Ol%C3%A1!%20Vi%20o%20portf%C3%B3lio%20e%20gostaria%20de%20falar%20sobre%20meu%20projeto."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-white text-[#0066CC] hover:bg-gray-100 font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Falar no WhatsApp
              </Button>
            </a>
            <Link href="/">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Voltar para Proposta
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
