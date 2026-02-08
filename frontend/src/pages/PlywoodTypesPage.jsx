import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Droplets, Shield, CheckCircle2, AlertTriangle, Phone } from "lucide-react";

const plywoodTypes = [
  {
    id: "resinado",
    name: "Compensado Resinado",
    description: "Compensado com cola fenólica WBP, resistente à umidade. Ideal para uso externo.",
    applications: "Construção civil, Formas para concreto, Obras externas",
    moisture: "Alta",
    durability: "Alta",
    recommended: "Formas de concreto, Construção civil, Andaimes"
  },
  {
    id: "plastificado",
    name: "Compensado Plastificado",
    description: "Compensado revestido com filme fenólico, superfície lisa e impermeável.",
    applications: "Formas para concreto aparente, Pisos de caminhão",
    moisture: "Muito Alta",
    durability: "Muito Alta",
    recommended: "Concreto aparente, Carrocerias, Pisos industriais"
  },
  {
    id: "naval",
    name: "Compensado Naval",
    description: "Compensado com cola especial para exposição constante à água.",
    applications: "Embarcações, Áreas molhadas, Decks",
    moisture: "Extrema",
    durability: "Extrema",
    recommended: "Barcos, Piscinas, Áreas externas permanentes"
  },
  {
    id: "estrutural",
    name: "Compensado Estrutural",
    description: "Compensado de alta resistência mecânica para uso em estruturas.",
    applications: "Estruturas, Mezaninos, Coberturas",
    moisture: "Média-Alta",
    durability: "Alta",
    recommended: "Estruturas de madeira, Mezaninos, Telhados"
  },
  {
    id: "comum",
    name: "Compensado Comum",
    description: "Compensado para uso interno, com cola MR. Econômico e versátil.",
    applications: "Móveis, Marcenaria, Divisórias internas",
    moisture: "Baixa",
    durability: "Média",
    recommended: "Móveis, Embalagens, Forros internos"
  }
];

export default function PlywoodTypesPage() {
  const [activeId, setActiveId] = useState("resinado");
  const activeType = plywoodTypes.find(t => t.id === activeId);

  return (
    <div className="min-h-screen">
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="types-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Catálogo Técnico</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Tipos de Compensado
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              Conheça as características técnicas de cada tipo de compensado.
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white border-b border-stone-200 sticky top-16 md:top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2">
            <TypeButton id="resinado" label="Resinado" active={activeId} onClick={setActiveId} />
            <TypeButton id="plastificado" label="Plastificado" active={activeId} onClick={setActiveId} />
            <TypeButton id="naval" label="Naval" active={activeId} onClick={setActiveId} />
            <TypeButton id="estrutural" label="Estrutural" active={activeId} onClick={setActiveId} />
            <TypeButton id="comum" label="Comum" active={activeId} onClick={setActiveId} />
          </div>
        </div>
      </section>

      {activeType && (
        <section className="py-16 md:py-24 bg-white" data-testid="type-detail">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-stone-900 font-['Manrope'] mb-4">
                  {activeType.name}
                </h2>
                <p className="text-stone-600 text-lg leading-relaxed mb-8">{activeType.description}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-stone-50 border border-stone-200 rounded-sm p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-5 h-5 text-[#1B4D3E]" />
                      <span className="text-sm font-medium text-stone-500">Resistência à Umidade</span>
                    </div>
                    <span className="font-bold text-stone-900">{activeType.moisture}</span>
                  </div>
                  <div className="bg-stone-50 border border-stone-200 rounded-sm p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-[#1B4D3E]" />
                      <span className="text-sm font-medium text-stone-500">Durabilidade</span>
                    </div>
                    <span className="font-bold text-stone-900">{activeType.durability}</span>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-bold text-stone-900 mb-4 font-['Manrope']">Aplicações</h4>
                  <Badge variant="secondary" className="bg-[#1B4D3E]/10 text-[#1B4D3E]">
                    {activeType.applications}
                  </Badge>
                </div>

                <div>
                  <h4 className="font-bold text-stone-900 mb-4 font-['Manrope']">Recomendado Para</h4>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{activeType.recommended}</span>
                  </div>
                </div>
              </div>

              <div className="sticky top-40">
                <div className="bg-stone-50 border border-stone-200 rounded-sm p-8">
                  <img
                    src="https://images.pexels.com/photos/4628583/pexels-photo-4628583.jpeg"
                    alt={activeType.name}
                    className="w-full h-64 object-cover rounded-sm mb-6"
                  />
                  
                  <div className="bg-[#C6A87C]/10 border border-[#C6A87C]/30 rounded-sm p-4 mb-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-[#C6A87C] flex-shrink-0 mt-0.5" />
                      <p className="text-stone-600 text-sm">
                        A escolha incorreta do tipo de compensado pode causar problemas.
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/5542988697104?text=Olá! Gostaria de informações sobre ${activeType.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    data-testid="type-whatsapp-btn"
                  >
                    <Button className="w-full bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm py-6 font-bold">
                      <Phone className="w-5 h-5 mr-2" />
                      Consultar
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="types-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Dúvida sobre qual tipo usar?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Preciso de ajuda para escolher o tipo de compensado."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="types-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold">
                <Phone className="w-5 h-5 mr-2" />
                Falar com Especialista
              </Button>
            </a>
            <Link to="/consultoria" data-testid="types-cta-consulting">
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

function TypeButton({ id, label, active, onClick }) {
  return (
    <button
      onClick={() => onClick(id)}
      className={`px-4 py-2 rounded-sm font-medium text-sm whitespace-nowrap transition-all ${
        active === id ? "bg-[#1B4D3E] text-white" : "bg-stone-100 text-stone-600 hover:bg-stone-200"
      }`}
      data-testid={`type-tab-${id}`}
    >
      {label}
    </button>
  );
}
