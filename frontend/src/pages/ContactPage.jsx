import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Phone, Mail, Instagram, Send, MapPin, Clock } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);

  const subjects = [
    "Orçamento de compensado",
    "Consultoria técnica",
    "Dúvida sobre tipos de compensado",
    "Representação comercial",
    "Parceria / Fornecimento",
    "Outro assunto"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/contact`, formData);
      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Erro ao enviar mensagem. Tente novamente ou entre em contato via WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Fale Conosco</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Contato
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              Estamos prontos para ajudar. Entre em contato por WhatsApp, 
              e-mail ou através do formulário abaixo.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 bg-white" data-testid="contact-form-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-stone-900 mb-6 font-['Manrope']">
                Informações de Contato
              </h2>
              <p className="text-stone-600 leading-relaxed mb-8">
                Prefere uma resposta mais rápida? Fale diretamente pelo WhatsApp. 
                Estamos disponíveis para tirar suas dúvidas e ajudar no que precisar.
              </p>

              <div className="space-y-6 mb-10">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/5542988697104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-stone-50 border border-stone-200 rounded-sm hover:border-[#1B4D3E]/30 transition-colors group"
                  data-testid="contact-whatsapp"
                >
                  <div className="w-12 h-12 bg-green-500 rounded-sm flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 group-hover:text-[#1B4D3E] transition-colors">WhatsApp</p>
                    <p className="text-stone-600">+55 42 8869-7104</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:wlrepresentacoes25@gmail.com"
                  className="flex items-center gap-4 p-4 bg-stone-50 border border-stone-200 rounded-sm hover:border-[#1B4D3E]/30 transition-colors group"
                  data-testid="contact-email"
                >
                  <div className="w-12 h-12 bg-[#1B4D3E] rounded-sm flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 group-hover:text-[#1B4D3E] transition-colors">E-mail</p>
                    <p className="text-stone-600">wlrepresentacoes25@gmail.com</p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/wlsolucoescompensados"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-stone-50 border border-stone-200 rounded-sm hover:border-[#1B4D3E]/30 transition-colors group"
                  data-testid="contact-instagram"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 rounded-sm flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 group-hover:text-[#1B4D3E] transition-colors">Instagram</p>
                    <p className="text-stone-600">@wlsolucoescompensados</p>
                  </div>
                </a>
              </div>

              {/* Hours */}
              <div className="bg-[#1B4D3E]/5 border border-[#1B4D3E]/20 rounded-sm p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-[#1B4D3E]" />
                  <h4 className="font-semibold text-stone-900">Horário de Atendimento</h4>
                </div>
                <p className="text-stone-600 text-sm">
                  Segunda a Sexta: 8h às 18h<br />
                  Sábado: 8h às 12h
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-stone-50 border border-stone-200 rounded-sm p-8">
              <h2 className="text-2xl font-bold text-stone-900 mb-6 font-['Manrope']">
                Envie uma Mensagem
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Nome completo *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome"
                    className="bg-white"
                    data-testid="contact-name-input"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    className="bg-white"
                    data-testid="contact-email-input"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefone / WhatsApp</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(00) 00000-0000"
                    className="bg-white"
                    data-testid="contact-phone-input"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <Label>Assunto *</Label>
                  <Select 
                    value={formData.subject} 
                    onValueChange={(value) => setFormData(prev => ({ ...prev, subject: value }))}
                  >
                    <SelectTrigger className="bg-white" data-testid="contact-subject-select">
                      <SelectValue placeholder="Selecione o assunto" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject, index) => (
                        <SelectItem key={index} value={subject}>
                          {subject}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message">Mensagem *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Descreva sua necessidade..."
                    rows={5}
                    className="bg-white"
                    data-testid="contact-message-input"
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm py-6 font-bold"
                  data-testid="contact-submit-btn"
                >
                  {loading ? (
                    "Enviando..."
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensagem
                    </>
                  )}
                </Button>
              </form>

              <p className="text-stone-500 text-sm mt-4 text-center">
                Ou fale direto pelo{" "}
                <a
                  href="https://wa.me/5542988697104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1B4D3E] font-semibold hover:underline"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Message CTA */}
      <section className="py-16 bg-[#E5E5E0]" data-testid="quick-message">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1B4D3E] rounded-sm p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-['Manrope']">
              Precisa de resposta rápida?
            </h2>
            <p className="text-white/80 mb-8 max-w-xl mx-auto">
              Pelo WhatsApp você fala direto com nossa equipe e recebe atendimento imediato.
            </p>
            <a
              href="https://wa.me/5542988697104?text=Olá! Gostaria de mais informações sobre compensados."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="quick-whatsapp-btn"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Abrir WhatsApp Agora
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
