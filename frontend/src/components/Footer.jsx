import { Link } from "react-router-dom";
import { TreePine, Phone, Mail, Instagram, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B4D3E] text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-sm flex items-center justify-center">
                <TreePine className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="font-bold text-2xl tracking-tight font-['Manrope']">WL</span>
                <span className="text-sm text-white/70 block -mt-1">Compensados</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              25 anos de experiência em compensados. 
              Não vendemos apenas material, entregamos decisão técnica baseada em experiência real.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/wlsolucoescompensados"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5542988697104"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-sm flex items-center justify-center hover:bg-white/20 transition-colors"
                data-testid="footer-whatsapp"
              >
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-['Manrope']">Navegação</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Início" },
                { href: "/o-que-e-compensado", label: "O que é Compensado" },
                { href: "/tipos-de-compensado", label: "Tipos de Compensado" },
                { href: "/usos-do-compensado", label: "Usos do Compensado" },
                { href: "/nosso-trabalho", label: "Nosso Trabalho" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-['Manrope']">Serviços</h4>
            <ul className="space-y-3">
              {[
                { href: "/consultoria", label: "Consultoria Especializada" },
                { href: "/representacoes", label: "Representações" },
                { href: "/conteudo", label: "Conteúdo Educacional" },
                { href: "/sobre", label: "Sobre a WL" },
                { href: "/contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 font-['Manrope']">Contato</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/5542988697104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>+55 42 8869-7104</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:wlrepresentacoes25@gmail.com"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>wlrepresentacoes25@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/wlsolucoescompensados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
                >
                  <Instagram className="w-5 h-5 flex-shrink-0" />
                  <span>@wlsolucoescompensados</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              © {currentYear} WL Compensados. Todos os direitos reservados.
            </p>
            <p className="text-white/50 text-sm">
              25 anos de experiência no mercado de compensados
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
