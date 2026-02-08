import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers, Shield, DollarSign, Ruler, CheckCircle2 } from "lucide-react";

export default function WhatIsPlywoodPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="what-is-plywood-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Educacional</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              O que é Compensado?
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              Entenda o que é, como é produzido e por que é diferente de MDF, MDP e madeira maciça. 
              Conhecimento técnico para decisões seguras.
            </p>
          </div>
        </div>
      </section>

      {/* What is Plywood */}
      <section className="py-20 md:py-28 bg-white" data-testid="plywood-definition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 font-['Manrope'] mb-6">
                Definição Técnica
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                O <strong className="text-stone-900">compensado</strong> é um painel de madeira composto por diversas lâminas 
                (folhas finas de madeira) sobrepostas e coladas entre si, com as fibras de cada camada 
                dispostas em ângulos perpendiculares (geralmente 90°) em relação às adjacentes.
              </p>
              <p className="text-stone-600 leading-relaxed mb-6">
                Essa construção cruzada é o que confere ao compensado suas características superiores: 
                <strong className="text-stone-900">estabilidade dimensional</strong>, <strong className="text-stone-900">resistência mecânica</strong> e 
                <strong className="text-stone-900"> menor propensão a empenar</strong> ou rachar.
              </p>
              <p className="text-stone-600 leading-relaxed">
                O número de lâminas é sempre ímpar (3, 5, 7, 9...) para garantir equilíbrio estrutural 
                e evitar deformações.
              </p>
            </div>
            <div>
              <img
                src="https://images.pexels.com/photos/4628583/pexels-photo-4628583.jpeg"
                alt="Textura de compensado"
                className="rounded-sm shadow-xl w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Process */}
      <section className="py-20 md:py-28 bg-stone-50" data-testid="manufacturing-process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Processo</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Como é Produzido
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Seleção da Madeira",
                description: "Toras são selecionadas por espécie, diâmetro e qualidade. Cada tipo de compensado exige madeiras específicas."
              },
              {
                step: "02",
                title: "Laminação",
                description: "As toras são desenroladas em torno para produzir lâminas finas e contínuas de madeira."
              },
              {
                step: "03",
                title: "Secagem e Classificação",
                description: "Lâminas são secas até umidade controlada e classificadas por qualidade e uniformidade."
              },
              {
                step: "04",
                title: "Colagem e Prensagem",
                description: "Lâminas são empilhadas com adesivo, prensadas a quente e curadas para formar o painel final."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white border border-stone-200 rounded-sm p-8">
                <div className="text-4xl font-extrabold text-[#1B4D3E]/20 font-['Manrope'] mb-4">{item.step}</div>
                <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 md:py-28 bg-white" data-testid="material-comparison">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Comparativo</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Compensado vs Outros Materiais
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Entenda as diferenças técnicas entre compensado, MDF, MDP e madeira maciça para escolher o material certo.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-[#1B4D3E] text-white">
                  <th className="text-left p-4 font-bold font-['Manrope']">Característica</th>
                  <th className="text-center p-4 font-bold font-['Manrope']">Compensado</th>
                  <th className="text-center p-4 font-bold font-['Manrope']">MDF</th>
                  <th className="text-center p-4 font-bold font-['Manrope']">MDP</th>
                  <th className="text-center p-4 font-bold font-['Manrope']">Madeira Maciça</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { prop: "Resistência Mecânica", comp: "Alta", mdf: "Média", mdp: "Baixa-Média", maciça: "Muito Alta" },
                  { prop: "Estabilidade Dimensional", comp: "Excelente", mdf: "Boa", mdp: "Média", maciça: "Variável" },
                  { prop: "Resistência à Umidade", comp: "Variável*", mdf: "Baixa", mdp: "Baixa", maciça: "Variável" },
                  { prop: "Custo-Benefício", comp: "Excelente", mdf: "Bom", mdp: "Ótimo", maciça: "Baixo" },
                  { prop: "Aplicação Estrutural", comp: "Sim", mdf: "Não", mdp: "Não", maciça: "Sim" },
                  { prop: "Facilidade de Acabamento", comp: "Média", mdf: "Excelente", mdp: "Boa", maciça: "Excelente" },
                ].map((row, index) => (
                  <tr key={index} className={index % 2 === 0 ? "bg-stone-50" : "bg-white"}>
                    <td className="p-4 font-medium text-stone-900">{row.prop}</td>
                    <td className="p-4 text-center text-[#1B4D3E] font-semibold">{row.comp}</td>
                    <td className="p-4 text-center text-stone-600">{row.mdf}</td>
                    <td className="p-4 text-center text-stone-600">{row.mdp}</td>
                    <td className="p-4 text-center text-stone-600">{row.maciça}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-stone-500 text-sm mt-4">
            * Depende do tipo de cola utilizada (MR, WBP, fenólica) e do tipo de compensado.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="plywood-benefits">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Vantagens</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Por que Escolher Compensado
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Layers,
                title: "Estabilidade",
                description: "Construção cruzada minimiza empenamento e rachaduras. Ideal para aplicações que exigem precisão."
              },
              {
                icon: Shield,
                title: "Resistência",
                description: "Alta resistência mecânica em relação ao peso. Suporta cargas estruturais quando especificado corretamente."
              },
              {
                icon: DollarSign,
                title: "Custo-Benefício",
                description: "Melhor relação entre custo, desempenho e durabilidade comparado a painéis de partículas."
              },
              {
                icon: Ruler,
                title: "Versatilidade",
                description: "Diversos tipos para diferentes aplicações: naval, resinado, plastificado, estrutural e comum."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white border border-stone-200 rounded-sm p-8 text-center">
                <div className="w-14 h-14 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-[#1B4D3E]" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="what-is-plywood-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Quer saber qual compensado é ideal para você?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Conheça os tipos de compensado disponíveis e entenda qual atende melhor sua necessidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tipos-de-compensado" data-testid="goto-types-btn">
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                Ver Tipos de Compensado
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/consultoria" data-testid="goto-consulting-btn">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent">
                Falar com Especialista
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
