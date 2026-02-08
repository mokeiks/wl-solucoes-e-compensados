import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Play, Clock, Calendar, Phone } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function EducationalContentPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(`${API}/articles`);
        setArticles(response.data);
      } catch (error) {
        console.error("Error fetching articles:", error);
        // Fallback data
        setArticles([
          {
            id: "1",
            title: "Como escolher o compensado certo para sua obra",
            slug: "como-escolher-compensado-certo",
            summary: "Guia completo para não errar na especificação do compensado. Evite prejuízos e retrabalho.",
            category: "Guias",
            image_url: "https://images.pexels.com/photos/5466146/pexels-photo-5466146.jpeg"
          },
          {
            id: "2",
            title: "Diferenças entre MDF, MDP e Compensado",
            slug: "diferencas-mdf-mdp-compensado",
            summary: "Entenda as diferenças técnicas e saiba quando usar cada material.",
            category: "Educacional",
            image_url: "https://images.pexels.com/photos/4481256/pexels-photo-4481256.jpeg"
          },
          {
            id: "3",
            title: "Compensado para formas: quantas vezes posso reutilizar?",
            slug: "reutilizacao-compensado-formas",
            summary: "Saiba como maximizar o uso do compensado em formas de concreto.",
            category: "Técnico",
            image_url: "https://images.pexels.com/photos/8820168/pexels-photo-8820168.jpeg"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const getCategoryColor = (category) => {
    switch (category) {
      case "Guias": return "bg-blue-100 text-blue-700";
      case "Educacional": return "bg-green-100 text-green-700";
      case "Técnico": return "bg-purple-100 text-purple-700";
      default: return "bg-stone-100 text-stone-700";
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="educational-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Conhecimento</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Conteúdo Educacional
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              Artigos, guias e atualizações sobre o mercado de compensados. 
              Educação técnica como diferencial competitivo.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="py-20 md:py-28 bg-white" data-testid="featured-content">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Destaques</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Artigos em Destaque
            </h2>
            <p className="text-stone-600 mt-4 max-w-2xl mx-auto">
              Conteúdo técnico produzido por quem entende de compensado na prática.
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-stone-100 rounded-sm h-96 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8">
              {articles.map((article) => (
                <article
                  key={article.id}
                  className="bg-stone-50 border border-stone-200 rounded-sm overflow-hidden hover:border-[#1B4D3E]/30 transition-all hover:shadow-md group"
                  data-testid={`article-card-${article.id}`}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={article.image_url}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className={`absolute top-4 left-4 ${getCategoryColor(article.category)}`}>
                      {article.category}
                    </Badge>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope'] line-clamp-2 group-hover:text-[#1B4D3E] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-stone-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {article.summary}
                    </p>
                    <div className="flex items-center text-sm text-stone-500">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>5 min de leitura</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Topics */}
      <section className="py-20 md:py-28 bg-stone-50" data-testid="topics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Temas</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              O que você vai aprender
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: "Fundamentos do Compensado",
                description: "Entenda o que é, como é feito e por que é diferente de outros painéis.",
                count: "5 artigos"
              },
              {
                icon: "📏",
                title: "Especificação Técnica",
                description: "Como especificar corretamente o compensado para cada aplicação.",
                count: "8 artigos"
              },
              {
                icon: "🏗️",
                title: "Aplicações na Construção",
                description: "Uso de compensado em formas, estruturas e aplicações de obra.",
                count: "6 artigos"
              },
              {
                icon: "🪑",
                title: "Móveis e Marcenaria",
                description: "Compensado na fabricação de móveis: tipos, técnicas e acabamentos.",
                count: "4 artigos"
              },
              {
                icon: "⚠️",
                title: "Erros Comuns",
                description: "Os erros mais frequentes do mercado e como evitá-los.",
                count: "7 artigos"
              },
              {
                icon: "📊",
                title: "Mercado e Tendências",
                description: "Atualizações sobre o mercado de compensados e novas tecnologias.",
                count: "3 artigos"
              }
            ].map((topic, index) => (
              <div
                key={index}
                className="bg-white border border-stone-200 rounded-sm p-6 hover:border-[#1B4D3E]/30 transition-all cursor-pointer"
              >
                <div className="text-4xl mb-4">
                  {typeof topic.icon === 'string' ? topic.icon : <topic.icon className="w-10 h-10 text-[#1B4D3E]" />}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-2 font-['Manrope']">{topic.title}</h3>
                <p className="text-stone-600 text-sm mb-4">{topic.description}</p>
                <span className="text-xs font-medium text-[#1B4D3E]">{topic.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter/Updates */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="newsletter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Atualizações</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
              Fique por dentro do mercado
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8">
              Acompanhe nosso Instagram para novidades, dicas técnicas e atualizações 
              sobre o mercado de compensados.
            </p>
            <a
              href="https://instagram.com/wlsolucoescompensados"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="instagram-link"
            >
              <Button className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-8 py-6 font-bold text-base">
                Seguir no Instagram
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Courses Coming Soon */}
      <section className="py-20 md:py-28 bg-white" data-testid="courses">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="bg-[#C6A87C]/20 text-[#C6A87C] mb-4">Em breve</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-6 font-['Manrope']">
                Cursos e Capacitações
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                A WL está planejando cursos técnicos e capacitações sobre compensados. 
                Treinamentos práticos para profissionais que querem dominar o material.
              </p>
              <p className="text-stone-600 leading-relaxed mb-8">
                Quer ser avisado quando os cursos estiverem disponíveis? 
                Entre em contato e deixe seu interesse registrado.
              </p>
              <a
                href="https://wa.me/5542988697104?text=Olá! Tenho interesse nos cursos técnicos sobre compensados."
                target="_blank"
                rel="noopener noreferrer"
                data-testid="course-interest-btn"
              >
                <Button className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-8 py-4 font-bold">
                  <Phone className="w-5 h-5 mr-2" />
                  Tenho Interesse
                </Button>
              </a>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded-sm p-8">
              <h4 className="font-bold text-stone-900 mb-6 font-['Manrope']">Temas previstos:</h4>
              <ul className="space-y-4">
                {[
                  "Fundamentos técnicos do compensado",
                  "Especificação correta para obras",
                  "Compensado para formas de concreto",
                  "Compensado na marcenaria",
                  "Erros comuns e como evitar",
                  "Análise de qualidade do material"
                ].map((topic, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Play className="w-5 h-5 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="educational-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Tem uma dúvida específica?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Se não encontrou o que procurava, fale diretamente com nosso especialista.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá! Tenho uma dúvida técnica sobre compensados."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="educational-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Tirar Dúvida
              </Button>
            </a>
            <Link to="/consultoria" data-testid="educational-cta-consulting">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent">
                Agendar Consultoria
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
