import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock } from "lucide-react";
import { Link } from "wouter";

export default function ClientArea() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      <SEO 
        title="Área do Cliente - Versato Steel Frame"
        description="Acesso restrito para clientes Versato. Acompanhe sua obra, visualize documentos e cronogramas."
      />
      <WhatsAppButton />
      
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left Side - Branding */}
        <div className="md:w-1/2 bg-[#1A1A2E] text-white p-12 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/bg-dark.png')] opacity-40 bg-cover bg-center" />
          
          <div className="relative z-10">
            <Link href="/">
              <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 pl-0 mb-8">
                <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para Home
              </Button>
            </Link>
            <img src="/logo-white.png" alt="Versato" className="h-12 mb-8" />
            <h1 className="text-4xl font-bold mb-4">Portal do Cliente</h1>
            <p className="text-gray-300 text-lg max-w-md">
              Acompanhe o andamento da sua obra, acesse contratos, projetos e relatórios fotográficos em tempo real.
            </p>
          </div>

          <div className="relative z-10 mt-12">
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="w-12 h-12 rounded-full bg-[#0066CC]/20 flex items-center justify-center text-[#0066CC]">
                <Lock className="w-5 h-5" />
              </div>
              <p>Ambiente seguro e criptografado para sua proteção.</p>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form Sketch */}
        <div className="md:w-1/2 bg-white p-12 flex items-center justify-center">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-[#1A1A2E]">Acesse sua conta</h2>
              <p className="text-gray-500 mt-2">Entre com suas credenciais para continuar.</p>
            </div>

            <div className="space-y-6 opacity-60 pointer-events-none select-none relative">
              {/* Overlay indicating it's a sketch/coming soon */}
              <div className="absolute inset-0 z-20 flex items-center justify-center">
                <div className="bg-[#0066CC] text-white px-6 py-3 rounded-lg shadow-xl font-bold transform -rotate-3">
                  EM BREVE
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" placeholder="seu@email.com" />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Senha</Label>
                  <span className="text-xs text-[#0066CC] font-semibold">Esqueceu a senha?</span>
                </div>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>

              <Button className="w-full bg-[#1A1A2E] h-12 text-lg">
                Entrar
              </Button>
            </div>

            <div className="pt-6 border-t border-gray-100 text-center text-sm text-gray-500">
              Ainda não é cliente Versato? <br />
              <a href="https://wa.me/5586998617153" className="text-[#0066CC] font-bold hover:underline">
                Fale com um consultor
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
