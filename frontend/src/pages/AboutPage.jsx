import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Heart, Target, Eye, Shield, Users, Phone, TreePine } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Nossa História</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Sobre a WL
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              25 anos de tradição, conhecimento técnico e compromisso com o cliente. 
              Uma empresa familiar que construiu reputação fazendo o certo.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-white" data-testid="company-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Quem Somos</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Empresa Familiar com Tradição
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                A <strong className="text-stone-900">WL – Soluções, Representações e Consultoria em Compensados</strong> nasceu 
                da paixão pelo material e pela vontade de fazer diferente num mercado que 
                frequentemente vende errado por falta de conhecimento técnico.
              </p>
              <p className="text-stone-600 leading-relaxed mb-6">
                São <strong className="text-stone-900">25 anos de experiência</strong> acumulada em obras, aplicações reais 
                e tomada de decisão técnica. Conhecimento que foi construído na prática, 
                resolvendo problemas reais de clientes reais.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Hoje, a WL é reconhecida no mercado como referência em compensados. 
                Não apenas pelo fornecimento de material de qualidade, mas principalmente 
                pela <strong className="text-stone-900">honestidade técnica</strong> e pelo compromisso em indicar sempre 
                o que é certo para cada situação.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/27111449/pexels-photo-27111449.jpeg"
                alt="WL Compensados"
                className="rounded-sm shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#1B4D3E] text-white p-6 rounded-sm shadow-lg hidden md:block">
                <div className="flex items-center gap-3">
                  <TreePine className="w-8 h-8" />
                  <div>
                    <div className="text-xl font-bold font-['Manrope']">WL</div>
                    <div className="text-white/80 text-sm">Desde 2000</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 md:py-28 bg-stone-50" data-testid="mission-vision-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Propósito</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Missão, Visão e Valores
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Mission */}
            <div className="bg-white border border-stone-200 rounded-sm p-8">
              <div className="w-14 h-14 bg-[#1B4D3E] rounded-sm flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-4 font-['Manrope']">Missão</h3>
              <p className="text-stone-600 leading-relaxed">
                Levar conhecimento técnico do compensado ao mercado e transformar 
                compra em <strong className="text-stone-900">decisão segura</strong>. Poupar o cliente do erro, 
                do retrabalho e do prejuízo.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-[#1B4D3E] rounded-sm p-8">
              <div className="w-14 h-14 bg-white/10 rounded-sm flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 font-['Manrope']">Visão</h3>
              <p className="text-white/80 leading-relaxed">
                Ser <strong className="text-white">referência nacional</strong> em informação, consultoria 
                e fornecimento técnico de compensados. O nome que vem à mente 
                quando se pensa em compensado de qualidade.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white border border-stone-200 rounded-sm p-8">
              <div className="w-14 h-14 bg-[#1B4D3E] rounded-sm flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-4 font-['Manrope']">Valores</h3>
              <ul className="space-y-3">
                {[
                  "Experiência",
                  "Honestidade técnica",
                  "Responsabilidade",
                  "Respeito ao dinheiro do cliente"
                ].map((value, index) => (
                  <li key={index} className="flex items-center gap-2 text-stone-600">
                    <div className="w-2 h-2 bg-[#1B4D3E] rounded-full"></div>
                    {value}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials */}
      <section className="py-20 md:py-28 bg-white" data-testid="about-differentials">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Diferenciais</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              O que nos torna diferentes
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "25 Anos de Experiência",
                description: "Conhecimento acumulado em milhares de projetos e aplicações reais."
              },
              {
                icon: Shield,
                title: "Honestidade Técnica",
                description: "Indicamos o que é certo, não o que é mais caro ou mais fácil de vender."
              },
              {
                icon: Users,
                title: "Empresa Familiar",
                description: "Tradição e responsabilidade passadas de geração em geração."
              },
              {
                icon: Target,
                title: "Foco no Cliente",
                description: "Seu problema é nosso problema. Sua economia é nossa reputação."
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-[#1B4D3E]" />
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="company-timeline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Trajetória</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Nossa História
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {[
              {
                year: "2000",
                title: "O Início",
                description: "Edgar da Luz Walter inicia sua trajetória no mercado de compensados, aprendendo na prática."
              },
              {
                year: "2010",
                title: "Consolidação",
                description: "Com 10 anos de experiência, a WL se estabelece como referência técnica regional."
              },
              {
                year: "2020",
                title: "Expansão",
                description: "Início da representação de fábricas e ampliação da consultoria técnica."
              },
              {
                year: "2025",
                title: "Presente",
                description: "25 anos de mercado, reconhecimento nacional e compromisso com a excelência técnica."
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-[#1B4D3E] rounded-sm flex items-center justify-center text-white font-bold font-['Manrope']">
                    {item.year}
                  </div>
                  {index < 3 && <div className="w-0.5 h-full bg-[#1B4D3E]/30 mt-4"></div>}
                </div>
                <div className="flex-1 bg-white border border-stone-200 rounded-sm p-6">
                  <h3 className="text-lg font-bold text-stone-900 mb-2 font-['Manrope']">{item.title}</h3>
                  <p className="text-stone-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="about-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Quer conhecer melhor nosso trabalho?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Entre em contato e descubra como podemos ajudar seu projeto.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Gostaria de conhecer melhor o trabalho da WL."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="about-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Falar no WhatsApp
              </Button>
            </a>
            <Link to="/contato" data-testid="about-cta-contact">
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
