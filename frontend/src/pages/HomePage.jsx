import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Phone, 
  Calendar, 
  TreePine, 
  CheckCircle2, 
  Award,
  Hammer,
  HardHat,
  Truck,
  Factory,
  Ruler
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex items-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(27, 77, 62, 0.95), rgba(27, 77, 62, 0.7)), url('https://images.pexels.com/photos/4481256/pexels-photo-4481256.jpeg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="hero-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm px-4 py-2 mb-8">
              <Award className="w-5 h-5 text-[#C6A87C]" />
              <span className="text-white/90 text-sm font-medium">25 anos de experiência no mercado</span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight font-['Manrope'] mb-6">
              Especialistas em
              <span className="block text-[#C6A87C]">Compensados</span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-2xl">
              Não vendemos apenas compensado. <strong className="text-white">Entregamos decisão técnica baseada em experiência real.</strong> Consultoria, representação e venda técnica para quem não pode errar.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5542988697104?text=Olá! Gostaria de mais informações sobre compensados."
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-whatsapp-btn"
              >
                <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base w-full sm:w-auto">
                  <Phone className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </Button>
              </a>
              <Link to="/consultoria" data-testid="hero-consultoria-btn">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base w-full sm:w-auto bg-transparent">
                  <Calendar className="w-5 h-5 mr-2" />
                  Agendar Consultoria
                </Button>
              </Link>
              <Link to="/tipos-de-compensado" data-testid="hero-tipos-btn">
                <Button variant="ghost" className="text-white hover:bg-white/10 rounded-sm px-8 py-6 font-bold text-base w-full sm:w-auto">
                  Ver Tipos de Compensado
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1.5 h-3 bg-white/50 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 md:py-32 bg-white" data-testid="what-we-do-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">O que fazemos</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Três Frentes de Atuação
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              A WL atua em três frentes para garantir que você tenha o material certo, na hora certa, com a especificação correta.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Ruler,
                title: "Venda Técnica",
                description: "Fornecimento de compensados com especificação correta para cada aplicação. Sem erro, sem retrabalho."
              },
              {
                icon: Award,
                title: "Consultoria Especializada",
                description: "25 anos de experiência prática para orientar sua decisão. Indicação precisa do material adequado."
              },
              {
                icon: Factory,
                title: "Representação",
                description: "Representação de fábricas de compensado e fornecedores de matéria-prima com garantia de procedência."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-stone-50 border border-stone-200 rounded-sm p-8 hover:border-[#1B4D3E]/30 transition-all hover:shadow-md group"
              >
                <div className="w-14 h-14 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-[#1B4D3E] transition-colors">
                  <item.icon className="w-7 h-7 text-[#1B4D3E] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-32 bg-[#E5E5E0]" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Por que a WL</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Experiência que evita prejuízo
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Escolher o compensado errado custa caro. Retrabalho, material inadequado, falhas em obra. 
                Com a WL, você recebe orientação técnica de quem conhece o produto na prática, não na teoria.
              </p>

              <ul className="space-y-4">
                {[
                  "25 anos de experiência exclusiva com compensados",
                  "Conhecimento prático de obra, não de escritório",
                  "Indicação precisa evita erro e retrabalho",
                  "Representação de fábricas com garantia de procedência",
                  "Consultoria personalizada para cada projeto"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] mt-0.5 flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Link to="/sobre" data-testid="about-link">
                  <Button className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-8 py-4 font-bold">
                    Conheça a WL
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/27111449/pexels-photo-27111449.jpeg"
                alt="Compensado de madeira"
                className="rounded-sm shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#1B4D3E] text-white p-6 rounded-sm shadow-lg hidden md:block">
                <div className="text-4xl font-bold font-['Manrope']">25+</div>
                <div className="text-white/80 text-sm">Anos de experiência</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plywood Uses Preview */}
      <section className="py-20 md:py-32 bg-white" data-testid="uses-preview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Aplicações</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Principais Usos do Compensado
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Cada aplicação exige um tipo específico de compensado. Conheça as principais e entenda qual é o ideal para seu projeto.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: HardHat, title: "Construção Civil", description: "Estruturas, formas, andaimes" },
              { icon: Ruler, title: "Formas para Concreto", description: "Acabamento e reuso" },
              { icon: TreePine, title: "Móveis", description: "Estabilidade e durabilidade" },
              { icon: Truck, title: "Carrocerias", description: "Resistência a impactos" },
              { icon: Hammer, title: "Marcenaria", description: "Versatilidade e acabamento" },
              { icon: Factory, title: "Indústria", description: "Soluções sob medida" }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-stone-50 border border-stone-200 rounded-sm p-6 hover:border-[#1B4D3E]/30 transition-all hover:shadow-md flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-[#1B4D3E]" />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900 mb-1 font-['Manrope']">{item.title}</h3>
                  <p className="text-stone-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/usos-do-compensado" data-testid="see-all-uses-btn">
              <Button variant="outline" className="border-2 border-[#1B4D3E] text-[#1B4D3E] hover:bg-[#1B4D3E] hover:text-white rounded-sm px-8 py-4 font-bold">
                Ver Todos os Usos
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 md:py-32 relative"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(27, 77, 62, 0.95), rgba(27, 77, 62, 0.85)), url('https://images.pexels.com/photos/8820168/pexels-photo-8820168.jpeg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
        data-testid="cta-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Não arrisque seu projeto com material errado
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Converse com quem entende de compensado antes de comprar. 
            Uma consulta pode evitar semanas de retrabalho e milhares em prejuízo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Gostaria de uma consultoria sobre compensados para meu projeto."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-whatsapp-btn"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Falar com Especialista
              </Button>
            </a>
            <Link to="/consultoria" data-testid="cta-consultoria-btn">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent">
                <Calendar className="w-5 h-5 mr-2" />
                Agendar Consultoria
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
