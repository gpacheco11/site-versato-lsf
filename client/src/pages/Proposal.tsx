import { PricingCard } from "@/components/PricingCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, CheckCircle, Clock, Hammer, MapPin, Phone, Image as ImageIcon } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { Link } from "wouter";

export default function Proposal() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <SEO 
        title="Proposta Comercial - Divisória de Compartimentação Teresina Shopping"
        description="Proposta técnica e comercial para execução de divisória de compartimentação em Light Steel Frame no Teresina Shopping. Obra rápida e limpa."
      />
      <WhatsAppButton />
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-[#1A1A2E]">
        <div className="absolute inset-0 z-0 opacity-100 bg-[url('/bg-dark.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A2E]/80 to-[#1A1A2E]/90" />
        
        <div className="container relative z-10 text-center text-white">
          <img src="/logo-white.png" alt="Versato Steel Frame" className="h-24 mx-auto mb-8" />
          <div className="inline-block bg-[#0066CC]/20 border border-[#0066CC] px-4 py-1 rounded-full text-[#0066CC] font-bold uppercase tracking-wider text-sm mb-6">
            Proposta Comercial
          </div>
          <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-4">
            Divisória de Compartimentação
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Teresina Shopping • Grupo Claudino
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-[#0066CC] hover:bg-[#0055AA] text-white px-8 py-6 text-lg font-bold uppercase tracking-wide rounded-md">
              Ver Opções de Investimento <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Link href="/obras">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-bold uppercase tracking-wide rounded-md">
                <ImageIcon className="mr-2 w-5 h-5" /> Veja Nossas Obras
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Project Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-light.png')] opacity-30 bg-cover bg-center pointer-events-none" />
        <div className="container">
          <SectionHeader 
            title="Sobre o Projeto" 
            subtitle="Contexto e Necessidades"
          />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <MapPin className="w-8 h-8 text-[#0066CC] mb-4" />
                <h3 className="font-bold text-[#1A1A2E] mb-2">Localização</h3>
                <p className="text-gray-600 text-sm">Teresina Shopping, PI</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <Hammer className="w-8 h-8 text-[#0066CC] mb-4" />
                <h3 className="font-bold text-[#1A1A2E] mb-2">Finalidade</h3>
                <p className="text-gray-600 text-sm">Separação de 2 restaurantes</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <Clock className="w-8 h-8 text-[#0066CC] mb-4" />
                <h3 className="font-bold text-[#1A1A2E] mb-2">Prazo</h3>
                <p className="text-gray-600 text-sm">15 dias (Obra Noturna)</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                <CheckCircle className="w-8 h-8 text-[#0066CC] mb-4" />
                <h3 className="font-bold text-[#1A1A2E] mb-2">Sistema</h3>
                <p className="text-gray-600 text-sm">Light Steel Frame</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-[#1A1A2E] text-white p-8 rounded-xl shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#0066CC] rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2" />
                <h3 className="text-2xl font-bold mb-6 border-b border-gray-700 pb-4">Especificações Técnicas</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Metragem Linear</span>
                    <span className="text-xl font-bold">53,30 m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Pé-direito</span>
                    <span className="text-xl font-bold">7,30 m</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                    <span className="text-[#0066CC] font-bold uppercase">Área Total</span>
                    <span className="text-3xl font-bold text-[#0066CC]">389,09 m²</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-light.png')] opacity-60 bg-cover bg-center pointer-events-none" />
        <div className="container relative z-10">
          <SectionHeader 
            title="Resumo de Investimento" 
            subtitle="3 Cenários para sua Escolha"
            align="center"
          />
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              title="Econômica"
              subtitle="Foco em Custo"
              price="R$ 138.600"
              pricePerSqm="R$ 356,22/m²"
              icon="home"
              features={[
                "Perfil Ue 90 × 0,80mm",
                "<strong>1× Placa ST</strong> cada lado",
                "Lã de vidro 50mm",
                "Projeto Estrutural + ART",
                "Execução em 15 dias"
              ]}
            />
            
            <PricingCard
              title="Intermediária"
              subtitle="Custo × Benefício"
              price="R$ 152.600"
              pricePerSqm="R$ 392,20/m²"
              icon="star"
              recommended={true}
              variant="dark"
              features={[
                "Perfil Ue 90 × 0,80mm",
                "<strong>1× Placa Cimentícia 8mm</strong>",
                "Maior resistência mecânica",
                "Ideal para áreas úmidas",
                "Lã de vidro 50mm"
              ]}
            />
            
            <PricingCard
              title="Premium"
              subtitle="Máximo Isolamento"
              price="R$ 194.600"
              pricePerSqm="R$ 500,17/m²"
              icon="shield"
              features={[
                "Perfil Ue 90 × 0,80mm",
                "<strong>2× Placa ST</strong> cada lado",
                "Isolamento acústico superior",
                "Máxima privacidade",
                "Lã de vidro 50mm"
              ]}
            />
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-light.png')] opacity-30 bg-cover bg-center pointer-events-none" />
        <div className="container">
          <SectionHeader 
            title="Por que Steel Frame?" 
            subtitle="Comparativo com Alvenaria Convencional"
          />
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#1A1A2E] text-white">
                  <th className="p-4 text-left rounded-tl-lg">Critério</th>
                  <th className="p-4 text-left bg-[#0066CC]">Versato Steel Frame</th>
                  <th className="p-4 text-left rounded-tr-lg bg-gray-800 text-gray-400">Alvenaria Convencional</th>
                </tr>
              </thead>
              <tbody className="text-sm md:text-base">
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold text-[#1A1A2E]">Prazo de Execução</td>
                  <td className="p-4 bg-blue-50 font-bold text-[#0066CC]">15 Dias (Muito Rápido)</td>
                  <td className="p-4 text-gray-500">45-60 Dias (Lento)</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold text-[#1A1A2E]">Peso Estrutural</td>
                  <td className="p-4 bg-blue-50 font-bold text-[#0066CC]">Leve (Não sobrecarrega laje)</td>
                  <td className="p-4 text-gray-500">Pesado (Risco p/ shopping)</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold text-[#1A1A2E]">Sujeira e Entulho</td>
                  <td className="p-4 bg-blue-50 font-bold text-[#0066CC]">Obra Seca e Limpa</td>
                  <td className="p-4 text-gray-500">Muita sujeira e caçambas</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-bold text-[#1A1A2E]">Logística (Shopping)</td>
                  <td className="p-4 bg-blue-50 font-bold text-[#0066CC]">Fácil transporte noturno</td>
                  <td className="p-4 text-gray-500">Difícil (cimento, areia, tijolo)</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-[#1A1A2E]">Isolamento Acústico</td>
                  <td className="p-4 bg-blue-50 font-bold text-[#0066CC]">Superior (Lã de vidro)</td>
                  <td className="p-4 text-gray-500">Inferior (Bloco oco)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-[#1A1A2E] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-dark.png')] opacity-40 bg-cover bg-center" />
        <div className="container relative z-10">
          <SectionHeader 
            title="Cronograma de Execução" 
            subtitle="Entrega em 15 Dias Corridos"
            dark={true}
            align="center"
          />
          
          <div className="max-w-4xl mx-auto mt-12">
            <div className="relative">
              {/* Line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-[#0066CC] -translate-x-1/2" />
              
              {/* Item 1 */}
              <div className="relative flex items-center justify-between mb-12 flex-col md:flex-row">
                <div className="md:w-1/2 pr-8 text-right order-1 md:order-1 pl-12 md:pl-0 w-full text-left md:text-right">
                  <h3 className="text-xl font-bold text-[#0066CC]">Dias 1-3</h3>
                  <p className="text-gray-300">Mobilização, Logística e Marcação</p>
                </div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white rounded-full border-4 border-[#0066CC] -translate-x-1/2 z-10 top-0 md:top-1/2 md:-translate-y-1/2" />
                <div className="md:w-1/2 pl-8 order-2 md:order-2 hidden md:block" />
              </div>

              {/* Item 2 */}
              <div className="relative flex items-center justify-between mb-12 flex-col md:flex-row">
                <div className="md:w-1/2 pr-8 order-1 md:order-1 hidden md:block" />
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white rounded-full border-4 border-[#0066CC] -translate-x-1/2 z-10 top-0 md:top-1/2 md:-translate-y-1/2" />
                <div className="md:w-1/2 pl-8 text-left order-2 md:order-2 pl-12 w-full">
                  <h3 className="text-xl font-bold text-[#0066CC]">Dias 4-10</h3>
                  <p className="text-gray-300">Montagem da Estrutura e Chapeamento 1ª Face</p>
                </div>
              </div>

              {/* Item 3 */}
              <div className="relative flex items-center justify-between flex-col md:flex-row">
                <div className="md:w-1/2 pr-8 text-right order-1 md:order-1 pl-12 md:pl-0 w-full text-left md:text-right">
                  <h3 className="text-xl font-bold text-[#0066CC]">Dias 11-15</h3>
                  <p className="text-gray-300">Instalações, Isolamento, Fechamento e Limpeza</p>
                </div>
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white rounded-full border-4 border-[#0066CC] -translate-x-1/2 z-10 top-0 md:top-1/2 md:-translate-y-1/2" />
                <div className="md:w-1/2 pl-8 order-2 md:order-2 hidden md:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
        <div className="container text-center">
          <img src="/logo-white.png" alt="Versato" className="h-16 mx-auto mb-8 opacity-80" />
          <h2 className="text-2xl font-bold mb-8">Prontos para iniciar?</h2>
          
          <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0066CC] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400">Fale com Gabriel Pacheco</p>
                <p className="font-bold">(86) 99861-7153</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0066CC] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400">Email</p>
                <p className="font-bold">contato@versato.com.br</p>
              </div>
            </div>
          </div>
          
          <p className="text-gray-600 text-sm">
            © 2025 Versato Steel Frame. Todos os direitos reservados.<br/>
            CNPJ: 50.514.699/0001-86
          </p>
        </div>
      </footer>
    </div>
  );
}
