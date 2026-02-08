import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Factory, CheckCircle2, Shield, Award, Truck, Phone } from "lucide-react";

export default function RepresentationsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="representations-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Parcerias</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Representações
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              A WL representa fábricas de compensado e fornecedores de matéria-prima 
              com garantia de procedência, qualidade e padrão técnico.
            </p>
          </div>
        </div>
      </section>

      {/* What We Represent */}
      <section className="py-20 md:py-28 bg-white" data-testid="what-we-represent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">O que Representamos</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Fábricas e Fornecedores Selecionados
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                A WL atua como representante comercial de <strong className="text-stone-900">fábricas de compensado</strong> e 
                <strong className="text-stone-900"> fornecedores de matéria-prima</strong> criteriosamente selecionados. 
                Cada parceiro é escolhido com base em rigorosos critérios técnicos e de qualidade.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Isso significa que quando você compra através da WL, está levando material 
                com <strong className="text-stone-900">procedência garantida</strong>, fabricado dentro dos padrões técnicos 
                adequados e com a certeza de que foi corretamente especificado para sua aplicação.
              </p>

              <div className="space-y-4">
                {[
                  "Fábricas de compensado resinado e plastificado",
                  "Fornecedores de compensado naval e estrutural",
                  "Distribuidores de matéria-prima de qualidade",
                  "Parceiros com certificações e padrões técnicos"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5466146/pexels-photo-5466146.jpeg"
                alt="Fábrica de compensados"
                className="rounded-sm shadow-xl w-full h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 md:py-28 bg-stone-50" data-testid="representation-benefits">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Vantagens</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Por que Comprar com Representação
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Procedência Garantida",
                description: "Material de fábricas conhecidas, com histórico de qualidade comprovado."
              },
              {
                icon: Award,
                title: "Padrão Técnico",
                description: "Compensados fabricados dentro das especificações técnicas adequadas."
              },
              {
                icon: Factory,
                title: "Acesso Direto",
                description: "Relação direta com as fábricas permite resolver questões técnicas rapidamente."
              },
              {
                icon: Truck,
                title: "Logística Eficiente",
                description: "Cadeia de fornecimento otimizada para entrega no prazo."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white border border-stone-200 rounded-sm p-8 text-center hover:border-[#1B4D3E]/30 transition-all">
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

      {/* Selection Criteria */}
      <section className="py-20 md:py-28 bg-white" data-testid="selection-criteria">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.pexels.com/photos/4628583/pexels-photo-4628583.jpeg"
                alt="Qualidade do compensado"
                className="rounded-sm shadow-xl w-full h-[400px] object-cover"
              />
            </div>

            <div className="order-1 lg:order-2">
              <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Critérios</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Como Selecionamos Parceiros
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Não representamos qualquer fábrica. A seleção é criteriosa e considera 
                diversos fatores técnicos e comerciais para garantir que você receba 
                sempre material de qualidade.
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: "Qualidade do Produto",
                    description: "Avaliação técnica do compensado produzido, incluindo cola, lâminas e acabamento."
                  },
                  {
                    title: "Processo Fabril",
                    description: "Análise do processo de fabricação e controle de qualidade da fábrica."
                  },
                  {
                    title: "Histórico de Mercado",
                    description: "Reputação e tempo de atuação no mercado, com feedback de outros clientes."
                  },
                  {
                    title: "Capacidade de Fornecimento",
                    description: "Estrutura para atender demandas com consistência e prazo."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-8 h-8 bg-[#1B4D3E] rounded-sm flex items-center justify-center flex-shrink-0 text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 mb-1 font-['Manrope']">{item.title}</h4>
                      <p className="text-stone-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Factories */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="for-factories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Para Fábricas</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
              Quer ser representado pela WL?
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8">
              Se sua fábrica produz compensado de qualidade e busca ampliar sua presença 
              no mercado com representação técnica qualificada, entre em contato conosco.
            </p>
            <a
              href="https://wa.me/5542988697104?text=Olá! Sou de uma fábrica de compensados e gostaria de saber mais sobre representação."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="factory-contact-btn"
            >
              <Button className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Entrar em Contato
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="representations-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Precisa de compensado de qualidade?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Fale conosco e receba material com procedência garantida e especificação técnica correta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Preciso de compensado de qualidade para meu projeto."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="representations-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Solicitar Orçamento
              </Button>
            </a>
            <Link to="/tipos-de-compensado" data-testid="representations-cta-types">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent">
                Ver Tipos de Compensado
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
