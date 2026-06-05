/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Clock, 
  MapPin, 
  Instagram, 
  Phone, 
  Maximize, 
  CheckCircle, 
  Star, 
  Menu, 
  X, 
  Coffee, 
  Users, 
  Smile, 
  ArrowRight, 
  Heart, 
  HelpCircle,
  Scissors,
  BookmarkCheck,
  Award,
  ChevronRight,
  ShieldCheck,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Interfaces
interface Service {
  id: string;
  title: string;
  description: string;
  duration: string;
  priceEstimate?: string;
  icon: React.ElementType;
  detailedBenefits: string[];
  careInstructions: string;
}

interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  serviceType: string;
}

interface GalleryImage {
  id: string;
  url: string;
  category: 'alongamento' | 'nailart' | 'minimalist' | 'manicures';
  title: string;
  desc: string;
}

// =========================================================================
// CENTRAL DE CONFIGURAÇÃO DE IMAGENS DO SITE (CRISLANE SILVA NAIL DESIGNER)
// Substitua as URLs de exemplo abaixo para personalizar todas as fotos do site!
// =========================================================================
export const ATELIER_IMAGES = {
  // Imagem de Fundo da Seção Inicial (Hero)
  heroBackground: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=1920",

  // Imagem de Destaque na seção "Sobre Nós"
  aboutSection: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",

  // Imagens da Galeria de Fotos / Portfólio de Alongamento e Nail Design
  gallery: {
    photo1: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600",
    photo2: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&q=80&w=600",
    photo3: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600",
    photo4: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600",
    photo5: "https://images.unsplash.com/photo-1632345031435-8797b2d58045?auto=format&fit=crop&q=80&w=600",
    photo6: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=600",
  }
};

export default function App() {
  // Mobile menu control
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'alongamento' | 'nailart' | 'minimalist'>('all');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  // Custom interactive test styling state
  const [quizShape, setQuizShape] = useState<string>('');
  const [quizStyle, setQuizStyle] = useState<string>('');
  const [quizResult, setQuizResult] = useState<{title: string, desc: string, serviceId: string} | null>(null);

  // Contact info
  const salonName = "Crislane Silva Nail Designer";
  const whatsappNumber = "5511967316966";
  const primaryCallToAction = `https://wa.me/${whatsappNumber}`;
  const instagramHandle = "@crislanesilva.nails";
  const instagramUrl = "https://instagram.com/crislanesilva.nails";
  const salonAddress = "Rua Martim Francisco, 60 - Santa Cecília, São Paulo - SP";

  // Function to dynamically generate custom WhatsApp booking messages
  const getWhatsAppLink = (message: string) => {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  // Pre-configured elegant nail services data
  const services: Service[] = [
    {
      id: 'alongamento',
      title: 'Alongamento de Unhas',
      description: 'Alongamento premium em gel ou fibra de vidro com acabamento natural, curvatura perfeita e altíssima durabilidade.',
      duration: '120 min',
      priceEstimate: 'Sob consulta',
      icon: Sparkles,
      detailedBenefits: [
        'Curvatura anatômica de altíssima resistência',
        'Acabamento ultrafino e imperceptível ao toque',
        'Fibra de vidro importada e gel de tecnologia hipoalergênica',
        'Permite comprimento dos sonhos de forma segura'
      ],
      careInstructions: 'Evite usar as unhas como ferramentas, não manuseie produtos de limpeza fortes sem luva e realize a manutenção no prazo indicado de 20 a 25 dias.'
    },
    {
      id: 'manicure',
      title: 'Manicure Premium',
      description: 'Cuidado completo para as mãos com cuticulagem cuidadosa, lixamento anatômico e esmaltação tradicional impecável.',
      duration: '45 min',
      priceEstimate: 'Sob consulta',
      icon: Scissors,
      detailedBenefits: [
        'Corte contínuo e cuticulagem minuciosa com biossegurança total',
        'Esfoliação suave com blend hidratante exclusivo',
        'Esmaltes de marcas premium selecionadas',
        'Finalização com óleo secante nutritivo premium'
      ],
      careInstructions: 'Utilize hidratante de cutículas diariamente para manter a pele saudável e prolongar o aspecto limpo de suas unhas.'
    },
    {
      id: 'pedicure',
      title: 'Pedicure Exclusivo',
      description: 'Tratamento relaxante para os pés com esfoliação, remoção de cutículas, hidratação profunda e acabamento elegante.',
      duration: '50 min',
      priceEstimate: 'Sob consulta',
      icon: Heart,
      detailedBenefits: [
        'Escalda-pés revigorante aromático opcional',
        'Lixamento suave para remover calosidades sem agredir a pele',
        'Esmaltação impecável de alta durabilidade',
        'Massagem relaxante com fitoterápicos'
      ],
      careInstructions: 'Evite calçados extremamente apertados nos primeiros dias após o procedimento para preservar o brilho do esmalte.'
    },
    {
      id: 'nail-art',
      title: 'Nail Art Personalizada',
      description: 'Decorações exclusivas, traços finos pintados à mão, aplicação de joias, glitter degradê ou designs minimalistas sofisticados.',
      duration: '30 min +',
      priceEstimate: 'Varia de acordo com grau de detalhes',
      icon: Sparkle,
      detailedBenefits: [
        'Designs desenhados individualmente sob o seu perfil',
        'Uso de pedrarias francesas legítimas de brilho intenso',
        'Traços geométricos e abstratos com pincel ultrafino de precisão',
        'Variedade incrível de efeitos (cromo, glitter holográfico)'
      ],
      careInstructions: 'A blindagem final de brilho protege o design. Evite raspar objetos metálicos pesados para não arranhar as pedrarias.'
    },
    {
      id: 'blindagem',
      title: 'Blindagem de Unhas',
      description: 'Camada protetora em gel estruturado para fortalecer suas unhas naturais, evitando descamações, quebras e prolongando o esmalte.',
      duration: '60 min',
      priceEstimate: 'Sob consulta',
      icon: ShieldCheck,
      detailedBenefits: [
        'Excelente para unhas fracas que quebram facilmente ou descamam',
        'Cria uma barreira mecânica forte de polímero flexível',
        'Mantém o esmalte comum perfeito por até 15 dias',
        'Não altera o comprimento natural das suas unhas'
      ],
      careInstructions: 'A manutenção é recomendada a cada 20 dias para preencher a área de crescimento natural próxima à raiz.'
    },
    {
      id: 'manutencao',
      title: 'Manutenção Periódica',
      description: 'Retoque minucioso e nivelamento milimétrico do alongamento para garantir a integridade estrutural e beleza contínua das unhas.',
      duration: '90 min',
      priceEstimate: 'Sob consulta',
      icon: Clock,
      detailedBenefits: [
        'Remoção de infiltrações antigas e reajuste estrutural do ponto de tensão',
        'Renovação total da camada de brilho superior e esmaltação',
        'Verificação rigorosa da saúde da unha natural por baixo',
        'Higienização completa e desinfecção com produtos antissépticos premium'
      ],
      careInstructions: 'Mantenha rigorosamente o ciclo de manutenção para evitar dobras indesejáveis na fibra ou acúmulo de umidade.'
    },
    {
      id: 'esmaltacao-gel',
      title: 'Esmaltação em Gel',
      description: 'Esmalte premium de secagem instantânea em cabine LED/UV profissional que garante brilho espelhado e durabilidade de até 21 dias.',
      duration: '50 min',
      priceEstimate: 'Sob consulta',
      icon: BookmarkCheck,
      detailedBenefits: [
        'Secagem 100% instantânea - saia do salão pronta para colocar a mão na bolsa',
        'Brilho molhado indestrutível por semanas',
        'Zero descascamento ao realizar tarefas cotidianas',
        'Mantém as unhas rígidas e protegidas'
      ],
      careInstructions: 'Nunca tente arrancar o esmalte em gel puxando-o em casa. A remoção incorreta arranca camadas protetoras de queratina da unha.'
    },
    {
      id: 'cuidados-tratamentos',
      title: 'Spa e Tratamento Profundo',
      description: 'Protocolos exclusivos de nutrição celular, hidratação ativa de cutículas e spa das mãos para manter o brilho e saúde das unhas.',
      duration: '40 min',
      priceEstimate: 'Sob consulta',
      icon: Award,
      detailedBenefits: [
        'Banho de parafina morna ultra-hidratante nas mãos',
        'Sérum concentrado de queratina pura e óleo de argan nas cutículas',
        'Massagem dermoativa estimuladora de colágeno',
        'Remoção delicada de células mortas com microesfoliantes orgânicos'
      ],
      careInstructions: 'Potencialize o tratamento aplicando um creme hidratante à base de ureia antes de dormir.'
    }
  ];

  // Realistic reviews/testimonials with real-world high quality feel
  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Mariana G. Souza',
      rating: 5,
      text: 'Excelente atendimento do começo ao fim. O ambiente é extremamente impecável, silencioso e muito chique. A unha dura 30 dias intacta.',
      date: 'Há 2 semanas',
      serviceType: 'Alongamento em Fibra de Vidro'
    },
    {
      id: '2',
      name: 'Camila Alencar',
      rating: 5,
      text: 'A Cris é extremamente talentosa e atenta aos detalhes. Sempre saio apaixonada pelo resultado. O traço dela para nail art é perfeito.',
      date: 'Há 1 mês',
      serviceType: 'Nail Art Minimalista'
    },
    {
      id: '3',
      name: 'Beatriz Vasconcellos',
      rating: 5,
      text: 'Ambiente agradável, atendimento impecável e muita atenção aos detalhes de segurança. Tudo higienizado e o café é maravilhoso!',
      date: 'Há 3 dias',
      serviceType: 'Blindagem + Esmaltação em Gel'
    },
    {
      id: '4',
      name: 'Priscila de Oliveira',
      rating: 5,
      text: 'Minhas unhas eram fracas e quebravam toda hora. Depois da blindagem da Cris, elas cresceram saudáveis e lindas. Nota 1000!',
      date: 'Há 1 semana',
      serviceType: 'Blindagem de Unhas'
    }
  ];

  // Premium galleries mapping for aesthetic nail portfolios
  const galleryItems: GalleryImage[] = [
    {
      id: 'g1',
      url: ATELIER_IMAGES.gallery.photo1,
      category: 'alongamento',
      title: 'Babyboomer Clássica',
      desc: 'Alongamento de gel com degradê suave e curvatura natural refinada.'
    },
    {
      id: 'g2',
      url: ATELIER_IMAGES.gallery.photo2,
      category: 'nailart',
      title: 'Gold Detail Luxury',
      desc: 'Base nude perolada premium enriquecida com delicados traços de folha de ouro.'
    },
    {
      id: 'g3',
      url: ATELIER_IMAGES.gallery.photo3,
      category: 'minimalist',
      title: 'Minimal Nude Chic',
      desc: 'Esmaltação gel uniforme nude suave que complementa todos os tons de pele.'
    },
    {
      id: 'g4',
      url: ATELIER_IMAGES.gallery.photo4,
      category: 'manicures',
      title: 'Cuticulagem Perfeita',
      desc: 'Tratamento de alto padrão focado na harmonia e contorno das mãos.'
    },
    {
      id: 'g5',
      url: ATELIER_IMAGES.gallery.photo5,
      category: 'alongamento',
      title: 'Fibra de Vidro Amendoada',
      desc: 'Proporção elegante de formato amendoado, resistente e brilhante.'
    },
    {
      id: 'g6',
      url: ATELIER_IMAGES.gallery.photo6,
      category: 'nailart',
      title: 'Brilho Perolado Premium',
      desc: 'Efeito glazed donut sutil que traz sofisticação máxima em um visual contemporâneo.'
    }
  ];

  // Recommendation engine calculations based on users selection
  const runInteractiveQuiz = () => {
    if (!quizShape || !quizStyle) return;

    let title = "Alongamento em Fibra de Vidro com Nail Art";
    let desc = "Combinação perfeita de resistência com o formato dos seus sonhos e um acabamento artístico exclusivo desenhado à mão.";
    let serviceId = "nail-art";

    if (quizShape === 'quadrada' && quizStyle === 'classico') {
      title = "Blindagem Premium + Esmaltação em Gel Nude";
      desc = "Perfeito para quem ama unhas impecáveis, brilhantes, quadradas simétricas e com zero preocupação de descascar por 21 dias.";
      serviceId = "esmaltacao-gel";
    } else if (quizShape === 'amendoada' && quizStyle === 'minimalista') {
      title = "Alongamento Amendoado Slim de Fibra de Vidro";
      desc = "O queridinho das mulheres modernas: super elegante, alonga visualmente os dedos e oferece extrema naturalidade no dia a dia.";
      serviceId = "alongamento";
    } else if (quizShape === 'bailarina' && quizStyle === 'ousado') {
      title = "Alongamento Bailarina com Nail Art Foil de Ouro";
      desc = "Design imponente e contemporâneo. Ideal para marcar presença com formatos geométricos ousados e joias ultrafinas de alto nível.";
      serviceId = "nail-art";
    } else if (quizStyle === 'cuidados') {
      title = "Banho de Gel + Spa das Mãos Nutritivo";
      desc = "Tratamento profundo para curar unhas fracas, acompanhado de esfoliação celular, hidratação premium e polimento cuidadoso.";
      serviceId = "cuidados-tratamentos";
    }

    setQuizResult({ title, desc, serviceId });
  };

  useEffect(() => {
    runInteractiveQuiz();
  }, [quizShape, quizStyle]);

  const filteredGallery = activeTab === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  return (
    <div className="font-sans antialiased text-stone-800 bg-[#FAF8F5] leading-default min-h-screen">
      
      {/* Dynamic Ambient Header Bar / Header Banner for local SEO target */}
      <div className="bg-brand-dark text-brand-nude-100 py-2.5 px-4 text-xs tracking-wider text-center flex flex-wrap items-center justify-center gap-x-6 gap-y-1 border-b border-stone-800">
        <span className="flex items-center gap-1.5"><MapPin size={13} className="text-brand-gold-500" /> Santa Cecília, São Paulo - SP</span>
        <span className="hidden sm:inline-block">|</span>
        <span className="flex items-center gap-1.5"><Star size={13} className="fill-brand-gold-400 text-brand-gold-400" /> 130+ Avaliações 5 Estrelas</span>
        <span className="hidden md:inline-block">|</span>
        <span className="font-medium bg-brand-gold-600/30 text-brand-gold-100 px-2 py-0.5 rounded text-[10px] uppercase">Nail Designer Premium</span>
      </div>

      {/* Nav Section */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-brand-nude-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#" className="flex flex-col group" id="brand-logo-anchor">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-brand-dark uppercase group-hover:text-brand-gold-600 transition-colors">
              Crislane Silva
            </span>
            <span className="text-[9px] uppercase tracking-[0.35em] text-brand-gold-600 font-semibold -mt-1 pl-0.5">
              Nail Designer Premium
            </span>
          </a>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-10">
            <a href="#sobre" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Sobre</a>
            <a href="#servicos" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Serviços</a>
            <a href="#estilo" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Encontre Seu Estilo</a>
            <a href="#diferenciais" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Diferenciais</a>
            <a href="#depoimentos" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Avaliações</a>
            <a href="#localizacao" className="text-xs uppercase tracking-widest font-medium text-stone-600 hover:text-brand-dark transition-colors">Localização</a>
          </nav>

          {/* Core Booking conversion Button */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href={getWhatsAppLink("Olá Crislane! Vi o seu site e gostaria de conversar para agendar um horário para minhas unhas no salão.")}
              target="_blank" 
              rel="noreferrer"
              className="px-6 py-2.5 text-xs font-semibold uppercase tracking-widest bg-brand-dark text-white rounded-none border border-transparent hover:bg-brand-gold-600 hover:text-white transition-all duration-300 shadow-sm"
              id="cta-nav-whatsapp"
            >
              Agendar no WhatsApp
            </a>
          </div>

          {/* Hamburger Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
              className="p-2 text-brand-dark hover:text-brand-gold-600 focus:outline-none"
              aria-label="Menu principal"
              id="btn-mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-[#FAF8F5] border-t border-brand-nude-100 overflow-hidden"
              id="mobile-nav-panel"
            >
              <div className="px-5 py-6 flex flex-col gap-5 bg-[#FAF8F5]">
                <a 
                  href="#sobre" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Sobre Recinto
                </a>
                <a 
                  href="#servicos" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Serviços Refinados
                </a>
                <a 
                  href="#estilo" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Simulador de Estilo
                </a>
                <a 
                  href="#diferenciais" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Nossos Diferenciais
                </a>
                <a 
                  href="#depoimentos" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Avaliações das Clientes
                </a>
                <a 
                  href="#localizacao" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium tracking-wider text-stone-700 hover:text-brand-dark transition-colors border-b border-brand-nude-50 pb-2"
                >
                  Endereço & Contatos
                </a>

                <div className="pt-2 flex flex-col gap-4">
                  <a 
                    href={getWhatsAppLink("Olá Crislane, gostaria de agendar uma sessão pelo site.")}
                    target="_blank" 
                    rel="noreferrer"
                    className="w-full text-center py-3 bg-brand-dark text-[#FAF8F5] text-xs font-semibold tracking-widest uppercase transition-all hover:bg-brand-gold-600"
                  >
                    Agendar Horário
                  </a>
                  <a 
                    href={instagramUrl}
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 text-stone-600 hover:text-brand-gold-600 py-1 text-xs tracking-wider"
                  >
                    <Instagram size={16} /> Seguir {instagramHandle}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative bg-brand-dark text-white overflow-hidden" id="hero-section">
        {/* Background Overlay Decor */}
        <div className="absolute inset-0 bg-radial-gradient from-brand-charcoal/40 to-brand-dark/95 z-10" />
        
        {/* Hero Background Image */}
        <img 
          src={ATELIER_IMAGES.heroBackground} 
          alt="Salão de Nail Art Premium Atendimento" 
          className="absolute inset-0 w-full h-full object-cover opacity-35 object-center scale-105 transform transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-center text-center">
          
          {/* Subtle Accent Star */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#d4af37]/10 border border-[#d4af37]/35 px-4 py-1.5 rounded-full text-brand-gold-100 text-[11px] uppercase tracking-widest mb-6"
          >
            <Sparkles size={11} className="text-[#d4af37] animate-pulse" />
            Atendimento Premium sob Medida em SP
          </motion.div>

          {/* Heading Serif */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight max-w-4xl leading-none text-[#F6EFE6]"
          >
            Crislane Silva <br/>
            <span className="font-normal italic text-brand-gold-500 font-serif">Nail Designer</span>
          </motion.h1>

          {/* Subtitle Under */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-base sm:text-xl font-medium tracking-wide text-brand-nude-100 max-w-2xl font-serif"
          >
            "Beleza, elegância e cuidado em cada detalhe das suas unhas."
          </motion.p>

          {/* Context support text */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 text-xs sm:text-sm text-stone-300 max-w-xl font-light tracking-wide leading-relaxed"
          >
            Mais de <b className="text-brand-gold-500 font-semibold">130 avaliações 5 estrelas</b> e atendimento especializado para realçar sua beleza com técnicas modernas e acabamento impecável. Venha viver essa experiência.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
          >
            <a 
              href={getWhatsAppLink("Olá Crislane, gostaria de agendar uma sessão para minhas unhas no salão premium. Pode me passar os horários disponíveis por favor?")}
              target="_blank" 
              rel="noreferrer"
              className="px-8 py-4 bg-brand-gold-500 text-brand-dark hover:bg-brand-gold-600 hover:text-white transition-all duration-300 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg"
              id="hero-whatsapp-booking"
            >
              <Phone size={14} className="fill-current" />
              Agendar Pelo WhatsApp
            </a>
            <a 
              href="#servicos" 
              className="px-8 py-4 border border-brand-nude-300 text-brand-nude-100 hover:bg-[#FAF8F5]/10 hover:text-white transition-all duration-300 text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
              id="hero-view-services"
            >
              Conhecer Serviços
              <ArrowRight size={14} />
            </a>
          </motion.div>

          {/* trust badge row */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-x-10 gap-y-4 pt-10 border-t border-stone-800 w-full max-w-3xl"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-amber-400">
                <Star size={14} className="fill-current" />
                <Star size={14} className="fill-current" />
                <Star size={14} className="fill-current" />
                <Star size={14} className="fill-current" />
                <Star size={14} className="fill-current" />
              </div>
              <span className="text-xs text-stone-300 tracking-wider">130+ Avaliações do Google</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={14} className="text-brand-gold-500" />
              <span className="text-xs text-stone-300 tracking-wider">Materiais 100% Esterilizados</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={14} className="text-brand-gold-500" />
              <span className="text-xs text-stone-300 tracking-wider">Atendimento Reservado</span>
            </div>
          </motion.div>
        </div>

        {/* Ambient Bottom Wave Curve in nude color to bridge content smoothly */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#FAF8F5] rounded-t-2xl z-25" />
      </section>

      {/* Trust Stats Row Decor */}
      <section className="bg-brand-gold-50 py-10 border-b border-brand-nude-100" id="brand-trust-stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">5.0 ★</div>
              <div className="text-xs tracking-wider text-stone-500 uppercase mt-1">Classificação Google</div>
            </div>
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">130+</div>
              <div className="text-xs tracking-wider text-stone-500 uppercase mt-1">Clientes Satisfeitas</div>
            </div>
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">100%</div>
              <div className="text-xs tracking-wider text-stone-500 uppercase mt-1">Materiais Descartáveis/Autoclavados</div>
            </div>
            <div>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-brand-dark">SP</div>
              <div className="text-xs tracking-wider text-stone-500 uppercase mt-1">Excelente Localidade</div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-brand-nude-50" id="sobre">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-none overflow-hidden max-w-full z-15 border border-brand-nude-200 shadow-xl">
                <img 
                  src={ATELIER_IMAGES.aboutSection} 
                  alt="Trabalho de Alongamento de unhas em andamento delicado" 
                  className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Abs Accent card */}
              <div className="absolute -bottom-6 -right-6 bg-brand-dark text-[#FAF8F5] p-6 max-w-[240px] shadow-2xl border border-stone-800 hidden sm:block z-20">
                <p className="text-lg font-serif italic text-brand-gold-500">"Cada unha é uma joia esculpida de forma personalizada para você."</p>
                <div className="mt-3 text-[10px] uppercase tracking-widest text-[#FAF8F5]/60 font-semibold">Crislane Silva</div>
              </div>

              {/* Decorative background outline beige block */}
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-brand-gold-500/30 -z-10 translate-x-3 translate-y-3" />
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              
              <div className="flex items-center gap-2 mb-3">
                <span className="w-10 h-[1px] bg-brand-gold-600 block" />
                <span className="text-xs uppercase tracking-widest text-brand-gold-600 font-semibold">Elegância e Sofisticação</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-dark">
                Um Espaço de Beleza <br/>
                <span className="font-normal italic text-brand-gold-600 font-serif">Feito Para Você</span>
              </h2>

              <p className="mt-6 text-stone-600 text-sm sm:text-base leading-relaxed">
                Crislane Silva Nail Designer é um espaço especializado em unhas e beleza, reconhecido pelo atendimento acolhedor, excelência técnica e resultados de alta qualidade. Cada cliente recebe atenção personalizada em um ambiente confortável e sofisticado.
              </p>

              <p className="mt-4 text-stone-600 text-sm leading-relaxed font-light">
                Esqueça salões lotados e barulhentos. Aqui, você é única. Trabalhamos com insumos de padrão internacional e protocolos de biossegurança rígidos, oferecendo não apenas beleza visual imediata, mas durabilidade e integridade para as suas unhas.
              </p>

              {/* Key trust bullets */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-800">Atendimento Personalizado</h4>
                    <p className="text-xs text-stone-500 mt-0.5">Tempo dedicado exclusivamente ao formato e perfil das suas mãos.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-gold-600 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-800">Ambiente Agradável</h4>
                    <p className="text-xs text-stone-500 mt-0.5">Espaço climatizado, aconchegante e silencioso para sua total descontração.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-gold-700 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-800">Profissionais Experientes</h4>
                    <p className="text-xs text-stone-500 mt-0.5">Técnicas atualizadas e as últimas tendências do nail design internacional.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-brand-gold-700 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-800">Espaço Acolhedor e Inclusivo</h4>
                    <p className="text-xs text-stone-500 mt-0.5">Um ambiente feito para acolher e celebrar a pluralidade de cada cliente.</p>
                  </div>
                </div>
              </div>

              {/* Instantly book from narrative */}
              <div className="mt-10">
                <a 
                  href={getWhatsAppLink("Olá Crislane! Gostaria de fazer meu agendamento. Li mais sobre o seu espaço e amei o compromisso com a beleza personalizada.")}
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-dark border-b-2 border-brand-gold-600 pb-1.5 hover:text-brand-gold-600 hover:border-brand-dark transition-all"
                  id="sobre-whatsapp-link"
                >
                  Agende sua Experiência Individual <ChevronRight size={14} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-brand-gold-50" id="servicos">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Services */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-brand-gold-600 inline-block" />
              <span className="text-xs uppercase tracking-widest text-brand-gold-600 font-semibold">Nosso Menu Exclusivo</span>
              <span className="w-8 h-[1px] bg-brand-gold-600 inline-block" />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-dark">
              Serviços de Alto Padrão <br/>
              <span className="font-normal italic text-brand-gold-600 font-serif">Para Suas Unhas</span>
            </h2>

            <p className="mt-4 text-stone-500 text-xs sm:text-sm tracking-wide leading-relaxed max-w-2xl mx-auto">
              Selecione o serviço ideal para o seu momento. Clique sobre o card para ver detalhes, biossegurança ou vantagens específicas de cada tratamento.
            </p>
          </div>

          {/* Grid of 8 Custom Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const ServiceIcon = service.icon;
              return (
                <div 
                  key={service.id} 
                  className="bg-white border border-brand-nude-100 p-6 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-xl transition-all duration-300 relative group"
                  id={`service-card-${service.id}`}
                >
                  {/* Background fine line decor */}
                  <div className="absolute top-0 right-0 w-16 h-1 bg-brand-nude-100 group-hover:bg-brand-gold-500 transition-colors" />

                  <div>
                    {/* Unique Icon */}
                    <div className="w-12 h-12 bg-brand-gold-50 text-brand-gold-700 flex items-center justify-center mb-6 rounded-none group-hover:bg-brand-dark group-hover:text-white transition-colors duration-300">
                      <ServiceIcon size={20} />
                    </div>

                    {/* Title */}
                    <h3 className="font-serif text-lg font-bold text-brand-dark tracking-normal group-hover:text-brand-gold-700 transition-colors">
                      {service.title}
                    </h3>

                    {/* Brief description */}
                    <p className="mt-3 text-xs text-stone-500 leading-relaxed min-h-[64px]">
                      {service.description}
                    </p>

                    {/* Quick highlight bar */}
                    <div className="mt-4 pt-4 border-t border-brand-nude-50 flex items-center justify-between text-[11px] uppercase tracking-wider text-stone-500 font-light">
                      <span>Tempo médio:</span>
                      <strong className="font-semibold text-brand-dark">{service.duration}</strong>
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="mt-6 pt-4 flex gap-2 w-full">
                    <button 
                      onClick={() => setSelectedService(service)}
                      className="flex-1 py-2 text-[10px] uppercase font-bold tracking-widest text-[#121110] bg-brand-gold-50 hover:bg-brand-gold-100 transition-all text-center border border-transparent"
                      id={`btn-details-${service.id}`}
                    >
                      Ver Detalhes
                    </button>
                    <a 
                      href={getWhatsAppLink(`Olá Crislane! Vi seu site e gostaria de agendar uma vaga de *${service.title}* premium. Quais são os próximos horários livres?`)}
                      target="_blank" 
                      rel="noreferrer"
                      className="flex-1 py-2 text-[10px] uppercase font-bold tracking-widest text-center text-white bg-brand-dark tracking-wide hover:bg-brand-gold-600 hover:text-white transition-all shadow-sm"
                      id={`btn-book-${service.id}`}
                    >
                      Reservar
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Aesthetic Nail Style Finder Quiz (IMMERSIVE INTERACTIVE WIDGET) */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-brand-dark text-[#FAF8F5] relative overflow-hidden" id="estilo">
        {/* Absolute Background Accent circles */}
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 rounded-full bg-brand-gold-700/10 blur-3xl" />
        <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 rounded-full bg-[#d4af37]/5 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Column Left Narrative & Instructions */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-10 h-[1px] bg-brand-gold-500 block" />
                <span className="text-xs uppercase tracking-widest text-brand-gold-400 font-semibold mb-0">Quiz Estético Interativo</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-gold-100">
                Encontre o Seu Estilo <br/>
                <span className="font-normal italic text-brand-gold-500 font-serif">De Unha Ideal</span>
              </h2>

              <p className="mt-4 text-stone-300 text-xs sm:text-sm leading-relaxed max-w-lg font-light">
                Não tem certeza de qual formato ou técnica combina mais com seu dia a dia? Responda às duas rápidas preferências abaixo e descubra a recomendação perfeita baseada na rotina do nosso ateliê de beleza.
              </p>

              {/* Google Reviews rating mini banner */}
              <div className="mt-8 p-5 bg-[#2d2a26]/75 border border-stone-800 rounded-none max-w-md">
                <div className="flex items-center gap-2 text-amber-400 mb-1.5">
                  <Star className="fill-current" size={14} />
                  <Star className="fill-current" size={14} />
                  <Star className="fill-current" size={14} />
                  <Star className="fill-current" size={14} />
                  <Star className="fill-current" size={14} />
                </div>
                <p className="text-xs text-stone-200 leading-relaxed font-light">
                  "Eu não sabia se a fibra ia durar pela minha rotina de digitação rápida no escritório, fiz o alongamento amendoado sob conselho da Cris e está perfeito!"
                </p>
                <div className="mt-2 text-[10px] tracking-wider text-brand-gold-500 font-semibold uppercase">Letícia Ribeiro — São Paulo</div>
              </div>
            </div>

            {/* Column Right The Dynamic Matcher Form */}
            <div className="lg:col-span-7 bg-[#23211f] border border-stone-800 p-6 sm:p-10 relative">
              <h3 className="font-serif text-xl sm:text-2xl text-brand-gold-100 mb-6 border-b border-stone-800 pb-4">
                Seletor de Estilos & Formatos
              </h3>

              {/* Step 1 Shape */}
              <div className="mb-6">
                <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-3">
                  1. Qual é o seu formato preferido de unhas?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'amendoada', label: 'Amendoada', sub: 'Elegante & Confortável' },
                    { id: 'quadrada', label: 'Quadrada', sub: 'Clássica & Marcante' },
                    { id: 'bailarina', label: 'Bailarina', sub: 'Moderna & Fina' },
                    { id: 'stiletto', label: 'Stiletto', sub: 'Ousada & Longa' }
                  ].map((shape) => (
                    <button
                      key={shape.id}
                      onClick={() => setQuizShape(shape.id)}
                      className={`p-3 text-left border rounded-none transition-all flex flex-col justify-between ${
                        quizShape === shape.id 
                          ? 'bg-brand-gold-600 text-white border-brand-gold-400' 
                          : 'bg-[#faf8f5]/5 text-stone-200 border-stone-800 hover:bg-[#faf8f5]/10'
                      }`}
                      id={`quiz-shape-${shape.id}`}
                    >
                      <span className="text-xs font-bold font-serif">{shape.label}</span>
                      <span className="text-[9px] text-[#FAF8F5]/60 mt-1">{shape.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 Tone style */}
              <div className="mb-8">
                <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-3">
                  2. Qual é a sua vibe estética de cores e acabamentos?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'classico', label: 'Clássico', sub: 'Nudes & Vermelhos' },
                    { id: 'minimalista', label: 'Minimalista', sub: 'Suave & Chic' },
                    { id: 'ousado', label: 'Ousado Art', sub: 'Glitter & Pedras' },
                    { id: 'cuidados', label: 'Saúde Pura', sub: 'Fortalecimento Slim' }
                  ].map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setQuizStyle(style.id)}
                      className={`p-3 text-left border rounded-none transition-all flex flex-col justify-between ${
                        quizStyle === style.id 
                          ? 'bg-brand-gold-600 text-white border-brand-gold-400' 
                          : 'bg-[#faf8f5]/5 text-stone-200 border-stone-800 hover:bg-[#faf8f5]/10'
                      }`}
                      id={`quiz-style-${style.id}`}
                    >
                      <span className="text-xs font-bold font-serif">{style.label}</span>
                      <span className="text-[9px] text-[#FAF8F5]/60 mt-1">{style.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Result Area */}
              <AnimatePresence mode="wait">
                {quizResult && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-5 bg-brand-dark border-l-4 border-brand-gold-500 text-[#FAF8F5] mb-6"
                    id="quiz-result-box"
                  >
                    <div className="text-[10px] uppercase tracking-widest text-[#d4af37]/90 font-semibold flex items-center gap-1">
                      <Sparkles size={11} /> Estilo Recomendado Para Você
                    </div>
                    <h4 className="font-serif text-lg font-bold text-[#faf8f5] mt-1.5">{quizResult.title}</h4>
                    <p className="text-xs text-stone-300 mt-2 font-light leading-relaxed">
                      {quizResult.desc}
                    </p>
                    <div className="mt-4">
                      <a 
                        href={getWhatsAppLink(`Olá Crislane! Fiz o teste no seu site e meu resultado deu: *${quizResult.title}*. Gostaria de saber os horários disponíveis para fazer este design.`)}
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-gold-400 uppercase tracking-widest hover:text-white transition-colors"
                        id="quiz-result-whatsapp-link"
                      >
                        Reservar Especialidade <ArrowRight size={12} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {!quizShape || !quizStyle ? (
                <div className="text-center p-4 bg-brand-dark/30 border border-dashed border-stone-800 text-stone-400 text-xs tracking-wider">
                  Por favor, escolha uma opção nos itens 1 e 2 para gerar o seu estilo de unha.
                </div>
              ) : null}

            </div>

          </div>
        </div>
      </section>

      {/* Fine Inspiration Gallery / Showcase */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]" id="portfolio">
        <div className="max-w-7xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-[1px] bg-brand-gold-600 block" />
                <span className="text-xs uppercase tracking-widest text-brand-gold-600 font-semibold mb-0">Sua Inspiração</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-dark">
                Galeria de Alto Padrão
              </h2>
            </div>

            {/* Filter controls */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
              {[
                { id: 'all', label: 'Ver Todos' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest transition-all ${
                    activeTab === tab.id 
                      ? 'bg-brand-dark text-white' 
                      : 'bg-brand-gold-50 text-stone-600 hover:bg-brand-nude-100 hover:text-stone-800'
                  }`}
                  id={`gallery-filter-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout of photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((img) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={img.id}
                  className="group bg-white border border-brand-nude-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow relative"
                  id={`gallery-item-${img.id}`}
                >
                  <div className="relative aspect-square overflow-hidden bg-stone-100">
                    <img 
                      src={img.url} 
                      alt={img.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover detail overlay elegant and minimalist */}
                    <div className="absolute inset-0 bg-brand-dark/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10" />
                    
                    <div className="absolute bottom-0 inset-x-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <span className="text-[9px] uppercase tracking-widest text-brand-gold-400 font-semibold">{img.category}</span>
                      <h4 className="font-serif text-lg font-bold text-[#FAF8F5] mt-1">{img.title}</h4>
                      <p className="text-xs text-stone-300 mt-1 font-light">{img.desc}</p>
                      
                      <div className="mt-4 pt-3 border-t border-stone-800">
                        <a 
                          href={getWhatsAppLink(`Olá Crislane! Vi a unha da galeria *"${img.title}"* e amei o estilo. Gostaria de saber a disponibilidade para fazer semelhante.`)}
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase text-brand-gold-500 hover:text-white transition-colors"
                          id={`gallery-item-booking-${img.id}`}
                        >
                          Quero Esse Modelo <ChevronRight size={10} />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Diferenciais Section in box blocks as requested */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-brand-nude-100" id="diferenciais">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-brand-gold-700 inline-block" />
              <span className="text-xs uppercase tracking-widest text-brand-gold-700 font-semibold">Os Altos Padrões</span>
              <span className="w-8 h-[1px] bg-brand-gold-700 inline-block" />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-dark">
              Nossos Diferenciais <br/>
              <span className="font-normal italic text-brand-gold-700 font-serif">Por que nos escolher?</span>
            </h2>
          </div>

          {/* Block layout columns split */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            
            {/* Diff 1 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-1">
              <div>
                <div className="text-3xl mb-4">⭐</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Mais de 130 avaliações positivas</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Satisfação garantida respaldada pelo Google e redes sociais. Nossas clientes atestam a qualidade, o carinho e o excelente acabamento.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Credibilidade Absoluta</div>
            </div>

            {/* Diff 2 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-2">
              <div>
                <div className="text-3xl mb-4">💅</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Atendimento especializado</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Nail design levado a sério. Estudo contínuo de formatos anatômicos e tendências mundiais de esmaltação e simetria de alongamento.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Excelência Técnica</div>
            </div>

            {/* Diff 3 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-3">
              <div>
                <div className="text-3xl mb-4">✨</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Ambiente confortável e sofisticado</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Cada assentamento e cadeira foi planejado para propiciar relaxamento pleno sob os mais rígidos cuidados de assepsia e bem-estar.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Estilo Luxury</div>
            </div>

            {/* Diff 4 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-4">
              <div>
                <div className="text-3xl mb-4">☕</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Café fresco, água e mimos de cortesia</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Sinta-se tratada com a máxima consideração. Servimos cafés gourmet escaldados especiais, chás selecionados e biscoitinhos finos para sua experiência.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Mimos & Cortesia</div>
            </div>

            {/* Diff 5 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-5">
              <div>
                <div className="text-3xl mb-4">🌈</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Espaço acolhedor e inclusivo</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Acolhemos todos os tipos de público com respeito e carinho absoluto. Aqui você é escutada e suas preferências estéticas são tratadas de forma sagrada.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Cuidado Humano</div>
            </div>

            {/* Diff 6 */}
            <div className="bg-[#FAF8F5] border border-brand-nude-200 p-8 flex flex-col justify-between hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300" id="diff-item-6">
              <div>
                <div className="text-3xl mb-4">📍</div>
                <h3 className="font-serif text-xl font-bold text-brand-dark">Fácil localização em São Paulo</h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-3 leading-relaxed font-light">
                  Localizadas no coração de Santa Cecília, próximo a metrôs e pontos estratégicos, com facilidade de acesso nas principais vias da capital.
                </p>
              </div>
              <div className="mt-6 text-[10px] uppercase font-bold tracking-widest text-[#c19b67]">Fácil Acesso</div>
            </div>

          </div>

        </div>
      </section>

      {/* Testimonials / Avaliações Section */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-brand-gold-50" id="depoimentos">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Reviews */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-8 h-[1px] bg-brand-gold-600 inline-block" />
              <span className="text-xs uppercase tracking-widest text-brand-gold-600 font-semibold">Voz de Quem Nos Conhece</span>
              <span className="w-8 h-[1px] bg-brand-gold-600 inline-block" />
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-brand-dark">
              Opinião das Nossas Clientes
            </h2>

            {/* Global Rating Score Display  */}
            <div className="mt-4 inline-flex items-center gap-3 bg-white border border-brand-nude-200 px-6 py-3 shadow-sm rounded-none">
              <span className="font-serif text-2xl font-black text-brand-dark">5,0</span>
              <div className="flex text-amber-400">
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
                <Star size={16} className="fill-current" />
              </div>
              <span className="text-xs text-stone-500 tracking-wider">Baseado em mais de 130 avaliações autênticas</span>
            </div>
          </div>

          {/* Testimonies list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {testimonials.map((test) => (
              <div 
                key={test.id} 
                className="bg-white border border-brand-nude-100 p-6 flex flex-col justify-between hover:shadow-lg transition-shadow relative"
                id={`testimonial-item-${test.id}`}
              >
                <div>
                  {/* Stars Row */}
                  <div className="flex text-amber-400 gap-1 mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-current" />
                    ))}
                  </div>

                  {/* Feedback text */}
                  <p className="text-stone-600 text-xs sm:text-sm font-light leading-relaxed italic">
                    "{test.text}"
                  </p>
                </div>

                {/* Profile Client footer */}
                <div className="mt-6 pt-4 border-t border-brand-nude-50">
                  <div className="font-serif text-sm font-bold text-brand-dark">
                    {test.name}
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[10px] text-stone-400 tracking-wide">
                    <span>{test.serviceType}</span>
                    <span>{test.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Call To Action (CATCHY) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-brand-dark text-white relative overflow-hidden" id="cta-section">
        {/* Absolute glow background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-gold-600/10 blur-3xl rounded-full" />
        
        <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center">
          <small className="text-xs uppercase tracking-[0.4em] text-brand-gold-400 font-semibold mb-4">Seu Momento de Cuidados e Autocuidado</small>
          
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#faf8f5]">
            Pronta para transformar <br className="hidden sm:inline" />
            <span className="font-normal italic text-brand-gold-500 font-serif">suas unhas?</span>
          </h2>

          <p className="mt-6 text-stone-300 text-xs sm:text-sm max-w-xl font-light tracking-wide leading-relaxed">
            Agende seu horário diretamente pelo WhatsApp de forma descomplicada. Nós daremos o retorno quase que imediato com a confirmação dos melhores slots livres do dia.
          </p>

          {/* Core Grand Conversion Button */}
          <div className="mt-10">
            <a 
              href={getWhatsAppLink("Olá Crislane! Quero agendar minhas unhas agora para garantir um atendimento premium. Como posso proceder com a reserva?")}
              target="_blank" 
              rel="noreferrer"
              className="px-10 py-5 bg-brand-gold-500 text-brand-dark hover:bg-brand-gold-600 hover:text-white transition-all duration-300 text-xs font-bold tracking-widest uppercase inline-all shadow-xl rounded-none flex items-center justify-center gap-3"
              id="cta-whatsapp-grand-button"
            >
              <Phone size={14} className="fill-current" />
              Agendar Agora no WhatsApp
            </a>
            <span className="block mt-3 text-[10px] text-stone-400 tracking-widest lowercase">Duração de resposta habitual menor que 10 minutos</span>
          </div>
        </div>
      </section>

      {/* Local Content Split Map Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-nude-50 border-t border-b border-brand-nude-100" id="localizacao">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Info Col */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-8 h-[1px] bg-brand-gold-700 block" />
                  <span className="text-xs uppercase tracking-widest text-brand-gold-700 font-semibold mb-0">Como nos encontrar</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-brand-dark">
                  Salão em Santa Cecília, SP
                </h2>

                <p className="mt-4 text-stone-500 text-xs sm:text-sm leading-relaxed font-light">
                  Estamos localizadas em um dos bairros mais charmosos e de fácil acesso de São Paulo. Venha usufruir de um espaço preparado para o seu bem-estar completo.
                </p>

                {/* Key specs details */}
                <div className="mt-8 flex flex-col gap-5">
                  
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-gold-100 flex items-center justify-center rounded-none text-brand-gold-700 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Endereço do Espaço</h4>
                      <p className="text-sm font-semibold text-stone-800 mt-1">{salonAddress}</p>
                      <p className="text-xs text-stone-500 mt-0.5 font-light">Santa Cecília, São Paulo - SP. Próximo de comércios e estacionamentos convenientes.</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-gold-100 flex items-center justify-center rounded-none text-brand-gold-700 shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Telefone / WhatsApp</h4>
                      <p className="text-sm font-semibold text-stone-800 mt-1">(11) 96731-6966</p>
                      <p className="text-xs text-stone-500 mt-0.5 font-light">Atendimento para dúvidas, orçamentos personalizados e solicitações urgentes.</p>
                    </div>
                  </div>

                  {/* Instagram */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-brand-gold-100 flex items-center justify-center rounded-none text-brand-gold-700 shrink-0">
                      <Instagram size={18} />
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase font-bold tracking-wider text-stone-400">Rede Social Oficial</h4>
                      <a 
                        href={instagramUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-sm font-semibold text-brand-gold-700 hover:text-brand-gold-600 mt-1 block hover:underline"
                      >
                        {instagramHandle}
                      </a>
                      <p className="text-xs text-stone-500 mt-0.5 font-light">Siga-nos para ver as fotos das unhas feitas todos os dias e dicas de durabilidade.</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Direct Route Action Link under GPS coordinates template details */}
              <div className="mt-8 pt-6 border-t border-brand-nude-200">
                <a 
                  href="https://maps.google.com/?q=Rua+Martim+Francisco+60+Santa+Cecilia+Sao+Paulo"
                  target="_blank" 
                  rel="noreferrer"
                  className="px-6 py-3 bg-brand-dark hover:bg-brand-gold-600 hover:text-white text-white text-xs tracking-widest font-bold uppercase transition-all duration-300 inline-flex items-center gap-2"
                  id="open-gps-navigation-link"
                >
                  <MapPin size={13} />
                  Abrir GPS no Celular
                </a>
              </div>
            </div>

            {/* Iframe Maps Google Embed Container */}
            <div className="lg:col-span-7 h-96 lg:h-auto min-h-[380px] bg-stone-200 relative border border-brand-nude-200 shadow-sm">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.812328659556!2d-46.65487732376044!3d-23.539247678814763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5840e69fed57%3A0xc3fe44840e1f3fe1!2sRua%20Martim%20Francisco%2C%2060%20-%20Santa%20Cec%C3%ADlia%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001226-000!5e0!3m2!1spt-BR!2sbr!4v1717612345678!5m2!1spt-BR!2sbr"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true}
                loading="lazy" 
                title="Localização do Salão de unhas de Crislane"
                referrerPolicy="no-referrer-when-downgrade"
                id="google-maps-iframe-widget"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Floating interactive details dialog modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="service-details-modal">
            {/* Modal Overlay backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)} 
              className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
              id="service-modal-overlay"
            />
            
            {/* Modal Content Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-[#FAF8F5] text-stone-800 p-6 sm:p-10 max-w-lg w-full relative max-h-[90vh] overflow-y-auto border border-brand-nude-200 shadow-2xl rounded-none"
              id="service-modal-content"
            >
              <button 
                onClick={() => setSelectedService(null)} 
                className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-brand-dark hover:bg-brand-nude-50 rounded-full transition-colors"
                id="btn-close-service-modal"
                aria-label="Fechar"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 text-brand-gold-600 mb-2">
                <Sparkles size={16} />
                <span className="text-[10px] uppercase font-bold tracking-[0.2em]">Tratamento Exclusivo da Cris</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-brand-dark">
                {selectedService.title}
              </h3>

              <p className="mt-4 text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                {selectedService.description}
              </p>

              {/* Perks block */}
              <div className="mt-6">
                <h4 className="text-xs uppercase font-bold tracking-wider text-brand-gold-700 mb-3 border-b border-brand-nude-100 pb-1.5">
                  Benefícios e diferenciais incluídos:
                </h4>
                <ul className="space-y-2">
                  {selectedService.detailedBenefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2 text-xs text-stone-600">
                      <CheckCircle size={14} className="text-brand-gold-600 mt-0.5 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Maintenance recommendations */}
              <div className="mt-6 p-4 bg-brand-gold-50 border-l-2 border-brand-gold-500">
                <h5 className="text-[10px] uppercase font-bold tracking-wider text-brand-gold-700">Dicas de durabilidade & Cuidados:</h5>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed font-light italic">
                  {selectedService.careInstructions}
                </p>
              </div>

              {/* Footer pricing estimate placeholder warning per strict standard */}
              <div className="mt-8 pt-5 border-t border-brand-nude-100 flex flex-wrap gap-4 items-center justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-stone-400 block">Tempo agendado</span>
                  <span className="text-xs font-semibold text-stone-800">{selectedService.duration} de sessão</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedService(null)} 
                    className="px-4 py-2 border border-brand-nude-200 text-stone-600 hover:bg-brand-nude-100 text-[11px] font-bold tracking-wider uppercase transition-all"
                  >
                    Fechar
                  </button>
                  <a 
                    href={getWhatsAppLink(`Olá Crislane! Vi as informações no site sobre *"${selectedService.title}"* de duração estimada de ${selectedService.duration}. Gostaria de agendar esse atendimento para mim.`)}
                    target="_blank" 
                    rel="noreferrer"
                    className="px-5 py-2 bg-brand-dark text-[#FAF8F5] hover:bg-brand-gold-600 text-[11px] font-bold tracking-wider uppercase transition-all"
                  >
                    Reservar agora
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating responsive WhatsApp Widget */}
      <a 
        href={getWhatsAppLink("Olá Crislane! Gostaria de esclarecer dúvidas ou escolher um horário para atendimento no salão de unhas.")} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 shadow-2xl transition-transform duration-300 hover:scale-110 flex items-center justify-center group"
        title="Agende atendimento direto"
        id="floating-whatsapp-trigger"
      >
        <span className="absolute right-full mr-2.5 bg-brand-dark text-white rounded-none border border-stone-800 text-[10px] py-1.5 px-3 uppercase tracking-widest font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all shadow-lg pointer-events-none">
          Precisa de Ajuda? Chame no Whatsapp
        </span>
        
        {/* Soft notification badge ping */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[8px] font-extrabold items-center justify-center text-white">1</span>
        </span>
        
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.1 1.455 4.8 1.455 5.539 0 10.043-4.503 10.046-10.045.002-2.684-1.042-5.207-2.943-7.11C16.63 1.55 14.113.508 11.428.508c-5.54 0-10.043 4.503-10.046 10.046-.002 1.748.455 3.323 1.393 4.81l-.999 3.648 3.73-.978zM18.106 14.8c-.3-.149-1.764-.87-2.034-.969-.27-.099-.467-.149-.662.149-.195.297-.756.969-.927 1.162-.17.199-.341.222-.641.074-.3-.149-1.265-.466-2.41-1.488-.89-.795-1.492-1.776-1.666-2.074-.175-.299-.019-.461.13-.61.135-.133.3-.349.45-.523.15-.174.2-.299.3-.499.1-.2.05-.375-.025-.524-.075-.15-.662-1.597-.91-2.189-.24-.576-.48-.497-.662-.505l-.563-.006c-.195 0-.51.074-.777.369-.266.294-1.015.992-1.015 2.417 0 1.425 1.035 2.803 1.18 2.997.145.195 2.036 3.111 4.931 4.358.689.297 1.227.474 1.646.607.693.22 1.325.19 1.824.114.557-.084 1.764-.72 2.014-1.417.25-.697.25-1.293.175-1.417-.075-.124-.269-.199-.569-.348z" />
        </svg>
      </a>

      {/* Local SEO keywords hidden footer banner / rich tags strictly human designed and helpful */}
      <section className="bg-brand-dark text-stone-500 py-6 border-t border-stone-900 text-xs text-center px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-6 gap-y-2">
          <span>Serviço Premium em Destaque:</span>
          <span className="text-stone-300">Nail Designer em São Paulo</span>
          <span className="text-stone-300">Alongamento de Unhas de Fibra de Vidro</span>
          <span className="text-stone-300">Manicure de Alto Padrão em Santa Cecília</span>
          <span className="text-stone-300">Procedimentos de Blindagem & Spa</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#121110] text-[#FAF8F5] pt-16 pb-10 px-4 sm:px-6 lg:px-8 border-t border-brand-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-stone-800">
            
            {/* Logo Col */}
            <div className="md:col-span-2">
              <a href="#" className="flex flex-col mb-4">
                <span className="font-serif text-2xl font-bold tracking-widest text-[#FAF8F5] uppercase">
                  Crislane Silva
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold-500 font-semibold pl-0.5">
                  Nail Designer Premium
                </span>
              </a>
              <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed max-w-sm mt-4">
                Beleza sob medida, cuidado com a saúde e as últimas tendências mundiais de embelezamento para enriquecer sua estima e valorizar suas mãos.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-brand-gold-500 font-semibold mb-6">Explore</h4>
              <ul className="space-y-3 text-xs text-stone-400 font-light">
                <li><a href="#sobre" className="hover:text-white transition-colors">Sobre o Espaço</a></li>
                <li><a href="#servicos" className="hover:text-white transition-colors">Menu de Serviços</a></li>
                <li><a href="#estilo" className="hover:text-white transition-colors">Seletor de Unhas</a></li>
                <li><a href="#diferenciais" className="hover:text-white transition-colors">Por Que nos Escolher</a></li>
                <li><a href="#depoimentos" className="hover:text-white transition-colors">Depoimentos do Google</a></li>
              </ul>
            </div>

            {/* Contact Specs */}
            <div>
              <h4 className="text-xs uppercase tracking-widest text-brand-gold-500 font-semibold mb-6">Contatos Úteis</h4>
              <ul className="space-y-3 text-xs text-stone-400 font-light">
                <li className="flex items-center gap-2"><Phone size={12} className="text-brand-gold-500 shrink-0" /> (11) 96731-6966</li>
                <li className="flex items-center gap-2">
                  <Instagram size={12} className="text-brand-gold-500 shrink-0" /> 
                  <a href={instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">{instagramHandle}</a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin size={12} className="text-brand-gold-500 shrink-0 mt-0.5" /> 
                  <span>Rua Martim Francisco, 60<br/>Santa Cecília, São Paulo - SP</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Core Footer legal claim */}
          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-stone-500 font-light gap-4">
            <p className="text-center sm:text-left">
              &copy; {new Date().getFullYear()} {salonName}. Todos os direitos reservados.
            </p>
            <p className="text-center sm:text-right flex items-center gap-1">
              <span>Feito com primor para São Paulo</span> <Heart size={10} className="fill-brand-gold-600 text-brand-gold-600" />
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
