import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, HardHat, CheckCircle2 } from "lucide-react";

export default function PlywoodUsesPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="uses-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Aplicações</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Principais Usos do Compensado
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              Cada aplicação exige um tipo específico de compensado.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" data-testid="uses-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <UseCard 
              title="Construção Civil" 
              description="O compensado é essencial na construção civil, desde formas para concreto até estruturas."
              types="Resinado, Plastificado, Estrutural"
            />
            <UseCard 
              title="Formas para Concreto" 
              description="Para moldar o concreto com perfeição. O tipo certo evita aderência e permite reuso."
              types="Plastificado, Resinado"
            />
            <UseCard 
              title="Móveis" 
              description="Na marcenaria, o compensado oferece estabilidade dimensional superior."
              types="Comum, Naval"
            />
            <UseCard 
              title="Carrocerias" 
              description="Pisos e laterais de caminhões exigem compensado resistente a impactos."
              types="Plastificado, Naval"
            />
            <UseCard 
              title="Marcenaria" 
              description="Do artesanal ao industrial, o compensado é a base de projetos duráveis."
              types="Comum, Resinado"
            />
            <UseCard 
              title="Indústria" 
              description="Embalagens, pallets, bases de máquinas e aplicações industriais."
              types="Comum, Resinado, Estrutural"
            />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="uses-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Precisa de ajuda para escolher?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tipos-de-compensado" data-testid="uses-types-btn">
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold">
                Ver Tipos de Compensado
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/consultoria" data-testid="uses-consulting-btn">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold bg-transparent">
                Agendar Consultoria
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function UseCard({ title, description, types }) {
  return (
    <div className="bg-stone-50 border border-stone-200 rounded-sm p-8 hover:border-[#1B4D3E]/30 transition-all">
      <div className="flex items-start gap-6">
        <div className="w-16 h-16 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center flex-shrink-0">
          <HardHat className="w-8 h-8 text-[#1B4D3E]" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-stone-900 mb-3 font-['Manrope']">{title}</h3>
          <p className="text-stone-600 leading-relaxed mb-4">{description}</p>
          <div className="border-t border-stone-200 pt-4">
            <p className="text-sm font-semibold text-stone-700 mb-2">Tipos recomendados:</p>
            <span className="inline-flex items-center gap-1 bg-[#1B4D3E]/10 text-[#1B4D3E] text-xs font-medium px-3 py-1 rounded-sm">
              <CheckCircle2 className="w-3 h-3" />
              {types}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
