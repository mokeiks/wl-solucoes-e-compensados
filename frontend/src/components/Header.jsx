import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, TreePine, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "/", label: "Início" },
  { href: "/o-que-e-compensado", label: "O que é Compensado" },
  { href: "/tipos-de-compensado", label: "Tipos" },
  { href: "/usos-do-compensado", label: "Usos" },
  { href: "/nosso-trabalho", label: "Nosso Trabalho" },
  { href: "/consultoria", label: "Consultoria" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (href) => location.pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 group"
            data-testid="header-logo"
          >
            <div className="w-10 h-10 bg-[#1B4D3E] rounded-sm flex items-center justify-center group-hover:bg-[#153A2F] transition-colors">
              <TreePine className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl text-[#1B4D3E] tracking-tight font-['Manrope']">WL</span>
              <span className="text-xs text-stone-500 block -mt-1">Compensados</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                data-testid={`nav-${item.href.replace("/", "") || "home"}`}
                className={`px-3 py-2 text-sm font-medium transition-colors rounded-sm ${
                  isActive(item.href)
                    ? "text-[#1B4D3E] bg-[#1B4D3E]/5"
                    : "text-stone-600 hover:text-[#1B4D3E] hover:bg-stone-100"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/5542988697104?text=Olá! Gostaria de mais informações sobre compensados."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-whatsapp-btn"
            >
              <Button className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-6 font-bold">
                <Phone className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" data-testid="mobile-menu-trigger">
                <Menu className="h-6 w-6 text-stone-700" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[350px] bg-white">
              <div className="flex flex-col h-full">
                <div className="flex items-center gap-2 mb-8 pt-4">
                  <div className="w-10 h-10 bg-[#1B4D3E] rounded-sm flex items-center justify-center">
                    <TreePine className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="font-bold text-xl text-[#1B4D3E] tracking-tight font-['Manrope']">WL</span>
                    <span className="text-xs text-stone-500 block -mt-1">Compensados</span>
                  </div>
                </div>

                <nav className="flex flex-col gap-1 flex-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-${item.href.replace("/", "") || "home"}`}
                      className={`px-4 py-3 text-base font-medium transition-colors rounded-sm ${
                        isActive(item.href)
                          ? "text-[#1B4D3E] bg-[#1B4D3E]/10"
                          : "text-stone-600 hover:text-[#1B4D3E] hover:bg-stone-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="pt-4 border-t border-stone-200">
                  <a
                    href="https://wa.me/5542988697104?text=Olá! Gostaria de mais informações sobre compensados."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    data-testid="mobile-whatsapp-btn"
                  >
                    <Button className="w-full bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm py-6 font-bold">
                      <Phone className="w-5 h-5 mr-2" />
                      Falar no WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
