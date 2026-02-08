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
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Phone, Calendar as CalendarIcon, Award, CheckCircle2, Clock, BookOpen, HardHat } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export default function ConsultingPage() {
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    notes: ""
  });
  const [dialogOpen, setDialogOpen] = useState(false);

  const timeSlots = [
    "08:00", "09:00", "10:00", "11:00", 
    "14:00", "15:00", "16:00", "17:00"
  ];

  const interests = [
    "Especificação de compensado para obra",
    "Consultoria para projeto de móveis",
    "Orientação sobre tipos de compensado",
    "Treinamento técnico para equipe",
    "Análise de material existente",
    "Outro assunto"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSchedule = () => {
    if (!formData.name || !formData.phone || !formData.interest) {
      toast.error("Por favor, preencha os campos obrigatórios.");
      return;
    }

    const dateStr = date ? format(date, "dd/MM/yyyy", { locale: ptBR }) : "A definir";
    const message = `Olá! Gostaria de agendar uma consultoria.

*Nome:* ${formData.name}
*Telefone:* ${formData.phone}
*Empresa:* ${formData.company || "Não informado"}
*Interesse:* ${formData.interest}
*Data preferida:* ${dateStr}
*Horário preferido:* ${time || "A definir"}
*Observações:* ${formData.notes || "Nenhuma"}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5542988697104?text=${encodedMessage}`, '_blank');
    
    toast.success("Redirecionando para WhatsApp...");
    setDialogOpen(false);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-[#1B4D3E] py-20 md:py-28" data-testid="consulting-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Consultoria</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-3 font-['Manrope'] leading-tight">
              Edgar da Luz Walter
            </h1>
            <p className="text-white/80 text-lg mt-6 leading-relaxed">
              25 anos de experiência prática exclusiva com compensado. 
              Conhecimento de obra, não de escritório.
            </p>
          </div>
        </div>
      </section>

      {/* Consultant Profile */}
      <section className="py-20 md:py-28 bg-white" data-testid="consultant-profile">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8482821/pexels-photo-8482821.jpeg"
                alt="Edgar da Luz Walter"
                className="rounded-sm shadow-xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#1B4D3E] text-white p-6 rounded-sm shadow-lg hidden md:block">
                <div className="text-4xl font-bold font-['Manrope']">25+</div>
                <div className="text-white/80 text-sm">Anos de experiência</div>
              </div>
            </div>

            {/* Info */}
            <div>
              <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Especialista</span>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 mb-6 font-['Manrope']">
                Quem é Edgar da Luz Walter
              </h2>
              
              <p className="text-stone-600 leading-relaxed mb-6">
                Profissional com <strong className="text-stone-900">25 anos de experiência prática exclusiva com compensado</strong>. 
                Atuação direta em obras, aplicações reais e tomada de decisão técnica.
              </p>

              <p className="text-stone-600 leading-relaxed mb-8">
                A consultoria é focada em indicar o material correto para cada uso, 
                evitando erros que custam caro e causam retrabalho. 
                <strong className="text-stone-900"> Conhecimento de quem está na obra, não de quem lê catálogo.</strong>
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "25 anos de experiência prática com compensados",
                  "Atuação direta em obras e aplicações reais",
                  "Consultoria focada em decisão técnica correta",
                  "Planejamento de cursos e capacitações técnicas",
                  "Diferencial: conhecimento prático, não teoria"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] flex-shrink-0" />
                    <span className="text-stone-700">{item}</span>
                  </div>
                ))}
              </div>

              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm px-8 py-6 font-bold text-base"
                    data-testid="schedule-consulting-btn"
                  >
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    Agendar Consultoria
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold font-['Manrope']">Agendar Consultoria</DialogTitle>
                    <DialogDescription>
                      Preencha os dados abaixo. Você será redirecionado para o WhatsApp para confirmar o agendamento.
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-6 py-4">
                    {/* Name */}
                    <div className="space-y-2">
                      <Label htmlFor="name">Nome completo *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Seu nome"
                        data-testid="consulting-name-input"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <Label htmlFor="phone">WhatsApp *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(00) 00000-0000"
                        data-testid="consulting-phone-input"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="seu@email.com"
                        data-testid="consulting-email-input"
                      />
                    </div>

                    {/* Company */}
                    <div className="space-y-2">
                      <Label htmlFor="company">Empresa</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Nome da empresa (opcional)"
                        data-testid="consulting-company-input"
                      />
                    </div>

                    {/* Interest */}
                    <div className="space-y-2">
                      <Label>Assunto da consultoria *</Label>
                      <Select 
                        value={formData.interest} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}
                      >
                        <SelectTrigger data-testid="consulting-interest-select">
                          <SelectValue placeholder="Selecione o assunto" />
                        </SelectTrigger>
                        <SelectContent>
                          {interests.map((interest, index) => (
                            <SelectItem key={index} value={interest}>
                              {interest}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                      <Label>Data preferida</Label>
                      <div className="border rounded-sm p-4">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          locale={ptBR}
                          disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                          className="mx-auto"
                          data-testid="consulting-calendar"
                        />
                      </div>
                      {date && (
                        <p className="text-sm text-stone-600">
                          Data selecionada: {format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </p>
                      )}
                    </div>

                    {/* Time */}
                    <div className="space-y-2">
                      <Label>Horário preferido</Label>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            className={`px-3 py-2 text-sm rounded-sm border transition-colors ${
                              time === slot
                                ? "bg-[#1B4D3E] text-white border-[#1B4D3E]"
                                : "bg-white text-stone-700 border-stone-200 hover:border-[#1B4D3E]"
                            }`}
                            data-testid={`time-slot-${slot}`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Notes */}
                    <div className="space-y-2">
                      <Label htmlFor="notes">Observações</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Descreva brevemente sua necessidade..."
                        rows={3}
                        data-testid="consulting-notes-input"
                      />
                    </div>

                    <Button 
                      onClick={handleSchedule}
                      className="w-full bg-[#1B4D3E] hover:bg-[#153A2F] text-white rounded-sm py-6 font-bold"
                      data-testid="confirm-schedule-btn"
                    >
                      <Phone className="w-5 h-5 mr-2" />
                      Confirmar via WhatsApp
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 bg-stone-50" data-testid="consulting-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#C6A87C] font-bold text-sm tracking-wider uppercase">Serviços</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              O que a Consultoria Oferece
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: HardHat,
                title: "Especificação Técnica",
                description: "Indicação do compensado correto para cada aplicação, evitando erros e retrabalho."
              },
              {
                icon: Award,
                title: "Análise de Projeto",
                description: "Avaliação técnica do seu projeto para garantir o material adequado."
              },
              {
                icon: BookOpen,
                title: "Treinamentos",
                description: "Capacitação técnica para equipes sobre uso correto de compensados."
              },
              {
                icon: Clock,
                title: "Suporte Contínuo",
                description: "Acompanhamento durante a execução do projeto para tirar dúvidas."
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-stone-200 rounded-sm p-6 text-center hover:border-[#1B4D3E]/30 transition-all"
              >
                <div className="w-14 h-14 bg-[#1B4D3E]/10 rounded-sm flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-7 h-7 text-[#1B4D3E]" />
                </div>
                <h3 className="font-bold text-stone-900 mb-2 font-['Manrope']">{service.title}</h3>
                <p className="text-stone-600 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-[#E5E5E0]" data-testid="how-consulting-works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#1B4D3E] font-bold text-sm tracking-wider uppercase">Processo</span>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mt-3 font-['Manrope']">
              Como Funciona a Consultoria
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Agendamento",
                description: "Escolha a data e horário que preferir. O agendamento é feito via WhatsApp para sua comodidade."
              },
              {
                step: "2",
                title: "Conversa Técnica",
                description: "Edgar analisa sua necessidade e indica o compensado correto, explicando os motivos técnicos."
              },
              {
                step: "3",
                title: "Especificação",
                description: "Você recebe a especificação técnica completa para executar seu projeto com segurança."
              }
            ].map((item, index) => (
              <div key={index} className="bg-white border border-stone-200 rounded-sm p-8 text-center">
                <div className="w-12 h-12 bg-[#1B4D3E] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-xl font-['Manrope']">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-stone-900 mb-3 font-['Manrope']">{item.title}</h3>
                <p className="text-stone-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-[#1B4D3E]" data-testid="consulting-cta">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 font-['Manrope']">
            Não deixe a dúvida virar prejuízo
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            Uma consultoria pode evitar semanas de retrabalho e milhares em material errado. 
            Fale com quem entende.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5542988697104?text=Olá Edgar! Gostaria de agendar uma consultoria sobre compensados."
              target="_blank"
              rel="noopener noreferrer"
              data-testid="consulting-cta-whatsapp"
            >
              <Button className="bg-white text-[#1B4D3E] hover:bg-white/90 rounded-sm px-8 py-6 font-bold text-base">
                <Phone className="w-5 h-5 mr-2" />
                Falar Direto com Edgar
              </Button>
            </a>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-[#1B4D3E] rounded-sm px-8 py-6 font-bold text-base bg-transparent"
                  data-testid="consulting-cta-schedule"
                >
                  <CalendarIcon className="w-5 h-5 mr-2" />
                  Agendar Horário
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>
    </div>
  );
}
