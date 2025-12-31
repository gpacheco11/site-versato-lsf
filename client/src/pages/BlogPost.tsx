import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, CheckCircle, Clock, Leaf, Shield, User, Zap } from "lucide-react";
import { Link } from "wouter";

export default function BlogPost() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-white">
      <SEO 
        title="5 Vantagens do Steel Frame que Você Precisa Conhecer"
        description="Rapidez, sustentabilidade e precisão. Descubra por que o Light Steel Frame é a melhor escolha para sua obra residencial ou comercial."
        image="/bg-dark.png"
      />
      <WhatsAppButton />
      
      {/* Header Image */}
      <div className="h-[40vh] bg-[#1A1A2E] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/bg-dark.png')] opacity-60 bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E] to-transparent" />
        <div className="container relative z-10 h-full flex flex-col justify-end pb-12">
          <Link href="/blog">
            <Button variant="ghost" className="text-white/80 hover:text-white hover:bg-white/10 mb-6 pl-0 w-fit">
              <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para o Blog
            </Button>
          </Link>
          <div className="bg-[#0066CC] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider w-fit mb-4">
            Tecnologia
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 max-w-4xl leading-tight">
            5 Vantagens do Steel Frame que Você Precisa Conhecer
          </h1>
          <div className="flex items-center text-gray-300 text-sm gap-6">
            <span className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> 15 Jan 2025</span>
            <span className="flex items-center"><User className="w-4 h-4 mr-2" /> Eng. Gabriel Pacheco</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <article className="container py-16 max-w-4xl">
        <div className="prose prose-lg max-w-none text-gray-700">
          <p className="lead text-xl text-gray-600 mb-8 border-l-4 border-[#0066CC] pl-6 italic">
            O Light Steel Frame (LSF) não é apenas uma tendência passageira; é a evolução natural da construção civil. Utilizado amplamente em países desenvolvidos, esse sistema ganha força no Brasil por entregar o que a alvenaria não consegue: precisão milimétrica e velocidade recorde.
          </p>

          <p className="mb-8">
            Se você está planejando construir ou reformar, precisa entender por que grandes construtoras e arquitetos estão migrando para o aço galvanizado. Confira as 5 principais vantagens:
          </p>

          <div className="space-y-12 my-12">
            {/* Vantagem 1 */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-[#0066CC]">
                  <Clock className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] m-0">1. Rapidez de Execução</h2>
              </div>
              <img 
                src="/images/blog-structure.webp" 
                alt="Estrutura Steel Frame em montagem rápida" 
                className="w-full h-[300px] object-cover rounded-lg mb-6 shadow-sm"
              />
              <p>
                O Steel Frame pode reduzir o tempo de obra em até <strong>60%</strong> comparado à alvenaria. Como os perfis são industrializados e a montagem é a seco, não há tempo de cura (secagem) de argamassa ou concreto. Uma casa que levaria 1 ano para ficar pronta pode ser entregue em 4 ou 5 meses.
              </p>
            </div>

            {/* Vantagem 2 */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Leaf className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] m-0">2. Sustentabilidade e Obra Limpa</h2>
              </div>
              <img 
                src="/images/blog-worker.jpg" 
                alt="Operário em obra limpa e organizada" 
                className="w-full h-[300px] object-cover rounded-lg mb-6 shadow-sm"
              />
              <p>
                Esqueça as caçambas de entulho. O LSF gera menos de 1% de resíduos, enquanto a alvenaria pode chegar a 25% de desperdício. Além disso, o aço é 100% reciclável e o sistema utiliza pouquíssima água, preservando recursos naturais.
              </p>
            </div>

            {/* Vantagem 3 */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                  <Shield className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] m-0">3. Isolamento Térmico e Acústico Superior</h2>
              </div>
              <img 
                src="/images/blog-house.jpg" 
                alt="Casa com isolamento térmico eficiente" 
                className="w-full h-[300px] object-cover rounded-lg mb-6 shadow-sm"
              />
              <p>
                As paredes de Steel Frame são "sanduíches" tecnológicos. Com o uso de lã de vidro ou PET no interior das paredes, o conforto térmico e acústico é muito superior ao do tijolo comum. Isso significa ambientes mais frescos no calor do Piauí e mais silêncio dentro de casa.
              </p>
            </div>

            {/* Vantagem 4 */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                  <Zap className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] m-0">4. Facilidade de Manutenção</h2>
              </div>
              <p>
                Precisa consertar um vazamento ou adicionar uma tomada? No Steel Frame, basta cortar a placa de gesso, fazer o reparo e fechar novamente. Sem quebra-quebra, sem marretas e sem sujeira pesada. A manutenção é cirúrgica e rápida.
              </p>
            </div>

            {/* Vantagem 5 */}
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#1A1A2E] m-0">5. Precisão Orçamentária</h2>
              </div>
              <img 
                src="/images/blog-assembly.jpg" 
                alt="Montagem precisa da estrutura metálica" 
                className="w-full h-[300px] object-cover rounded-lg mb-6 shadow-sm"
              />
              <p>
                O pesadelo dos "aditivos de obra" é minimizado drasticamente. Como o sistema é industrializado, o orçamento é calculado com precisão de parafusos. Você sabe exatamente quanto vai gastar do início ao fim, sem surpresas desagradáveis.
              </p>
            </div>
          </div>

          <div className="bg-[#1A1A2E] text-white p-8 rounded-xl mt-12 text-center">
            <h3 className="text-2xl font-bold mb-4">Quer construir com tecnologia e segurança?</h3>
            <p className="mb-8 text-gray-300">
              A Versato é especialista em Light Steel Frame no Piauí. Vamos transformar seu projeto em realidade.
            </p>
            <a 
              href="https://wa.me/5586998617153?text=Li%20o%20artigo%20sobre%20Steel%20Frame%20e%20gostaria%20de%20um%20or%C3%A7amento."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-[#0066CC] hover:bg-[#0055AA] text-white font-bold px-8 py-6 text-lg w-full sm:w-auto">
                Falar com um Especialista
              </Button>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
