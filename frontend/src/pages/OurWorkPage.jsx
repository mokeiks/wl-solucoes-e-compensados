import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Ruler, Award, Factory, CheckCircle2, Phone, Target, Shield, Users } from "lucide-react";

export default function OurWorkPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="our-work-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Como Trabalhamos</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Nosso Trabalho
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              A WL atua em três frentes para garantir que você tenha o material certo, 
              na hora certa, com a especificação correta.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 md:py-28 bg-white" data-testid="three-pillars">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Technical Sales */}
            <div className="bg-stone-50 border border-stone-200 rounded-sm p-8 hover:border-[#1B4D3E]/30 transition-all">
              <div className="w-16 h-16 bg-[#1B4D3E] rounded-sm flex items-center justify-center mb-6">
                <Ruler className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4 font-['Manrope']">Venda Técnica</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                Fornecimento de compensados com especificação correta para cada aplicação. 
                Não vendemos material, vendemos solução.
              </p>
              <ul className="space-y-3">
                {[
                  "Especificação técnica precisa",
                  "Material adequado à aplicação",
                  "Orientação de uso correto",
                  "Prevenção de erros comuns"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consulting */}
            <div className="bg-[#1B4D3E] rounded-sm p-8">
              <div className="w-16 h-16 bg-white/10 rounded-sm flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-['Manrope']">Consultoria Especializada</h3>
              <p className="text-white/80 leading-relaxed mb-6">
                25 anos de experiência prática para orientar sua decisão. 
                Conhecimento de obra, não de escritório.
              </p>
              <ul className="space-y-3">
                {[
                  "Análise técnica do projeto",
                  "Indicação do material ideal",
                  "Prevenção de retrabalho",
                  "Economia comprovada"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A87C] flex-shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/consultoria" className="block mt-6" data-testid="pillar-consulting-btn">
                <Button className="w-full bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm py-4 font-bold">
                  Agendar Consultoria
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>

            {/* Representation */}
            <div className="bg-stone-50 border border-stone-200 rounded-sm p-8 hover:border-[#1B4D3E]/30 transition-all">
              <div className="w-16 h-16 bg-[#1B4D3E] rounded-sm flex items-center justify-center mb-6">
                <Factory className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-stone-900 mb-4 font-['Manrope']">Representação</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                Representação de fábricas de compensado e fornecedores de matéria-prima 
                com garantia de procedência.
              </p>
              <ul className="space-y-3">
                {[
                  "Fábricas selecionadas",
                  "Garantia de procedência",
                  "Padrão técnico verificado",
                  "Cadeia de fornecimento confiável"
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="how-we-work">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Processo</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Como Funciona
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Do primeiro contato à entrega do material, cada etapa é pensada para garantir 
              que você receba exatamente o que precisa.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Contato Inicial",
                description: "Você nos conta sua necessidade por WhatsApp, telefone ou formulário."
              },
              {
                step: "02",
                title: "Análise Técnica",
                description: "Avaliamos seu projeto e identificamos o tipo de compensado adequado."
              },
              {
                step: "03",
                title: "Especificação",
                description: "Entregamos a especificação técnica completa com orientações de uso."
              },
              {
                step: "04",
                title: "Fornecimento",
                description: "Material entregue conforme especificação, com garantia de procedência."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#1B4D3E] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl font-['Manrope']">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 md:py-28 bg-white" data-testid="differentials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Diferenciais</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Por que trabalhar com a WL
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                O cliente chega com a necessidade e a WL entrega o material correto. 
                Simples assim. Sem surpresas, sem erros, sem retrabalho.
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Target,
                    title: "Foco no Problema",
                    description: "Entendemos sua necessidade antes de oferecer qualquer produto."
                  },
                  {
                    icon: Shield,
                    title: "Compromisso Técnico",
                    description: "Especificação baseada em experiência real, não em catálogo."
                  },
                  {
                    icon: Users,
                    title: "Relacionamento",
                    description: "Cliente que compra certo não tem problema. E volta."
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-[#1B4D3E]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-stone-900 mb-1 font-['Manrope']">{item.title}</h4>
                      <p className="text-stone-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8482821/pexels-photo-8482821.jpeg"
                alt="Trabalho técnico"
                className="rounded-sm shadow-xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="our-work-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Pronto para começar?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Conte sua necessidade. A gente resolve.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Gostaria de saber mais sobre os serviços da WL."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="our-work-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Falar no WhatsApp
              </Button>
            </a>
            <Link to="/contato" data-testid="our-work-cta-contact">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent">
                Enviar Mensagem
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
