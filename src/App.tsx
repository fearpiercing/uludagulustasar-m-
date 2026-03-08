/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ChevronRight, 
  Star, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Twitter, 
  Menu, 
  X, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Stethoscope,
  HeartPulse,
  Plus,
  Minus,
  MessageSquareText,
  Send
} from 'lucide-react';
import { getSmileConsultation } from './services/geminiService';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Constants ---
const SERVICES: Service[] = [
  {
    id: 'implants',
    title: 'Dental İmplant',
    description: 'Eksik dişlerinizi, gerçek diş gibi işlev gören kalıcı ve doğal görünümlü çözümlerle tamamlayın.',
    icon: <ShieldCheck className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ortho',
    title: 'Ortodonti',
    description: 'Invisalign ve şeffaf plaklar dahil olmak üzere mükemmel hizalanmış bir gülüş için modern çözümler.',
    icon: <Sparkles className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'smile',
    title: 'Gülüş Tasarımı',
    description: 'Lamine, beyazlatma ve estetik dolguları birleştiren kapsamlı bir estetik diş hekimliği yaklaşımı.',
    icon: <HeartPulse className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1468493858157-0da44aaf1d13?auto=format&fit=crop&q=80&w=800'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Selin Yılmaz",
    role: "Pazarlama Müdürü",
    content: "İnci Diş'teki bakım seviyesi eşsiz. Gülüş tasarımı sürecim çok akıcıydı ve sonuçlar hayatımı değiştirdi.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    id: 2,
    name: "Murat Demir",
    role: "Yazılım Mühendisi",
    content: "Dişçilerden her zaman çekinirdim ama buradaki ekip beni tamamen rahatlattı. Bursa'da tek geçerim.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=michael"
  },
  {
    id: 3,
    name: "Elif Kaya",
    role: "Grafik Tasarımcı",
    content: "Şeffaf plak tedavisi çok kolaydı. Yeni gülüşümü çok seviyorum ve dijital planlamayı görmek harikaydı.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=emma"
  }
];

const FAQS: FAQItem[] = [
  {
    question: "İmplant tedavisi ne kadar sürer?",
    answer: "Tüm süreç genellikle 3 ila 6 ay sürer. Bu, yerleştirme, iyileşme süreci (osseointegrasyon) ve final kron yerleşimini kapsar."
  },
  {
    question: "Şeffaf plaklar geleneksel teller kadar etkili mi?",
    answer: "Çoğu vaka için evet. Şeffaf plaklar çapraşıklık, boşluk ve belirli ısırma sorunlarını düzeltmede oldukça etkilidir."
  },
  {
    question: "Acil diş hizmeti veriyor musunuz?",
    answer: "Evet, diş acillerine öncelik veriyoruz ve şiddetli ağrı veya kırık diş gibi durumlar için aynı gün randevu vermeye çalışıyoruz."
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between rounded-full px-8 py-3 transition-all duration-300 ${isScrolled ? 'glass shadow-lg' : 'bg-transparent'}`}>
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-brand-950">BURSA<span className="font-light text-brand-500">İNCİDİŞ</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['Hizmetler', 'Doktorlar', 'Galeri', 'Yorumlar', 'SSS'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <button className="bg-brand-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 active:scale-95">
              Randevu Al
            </button>
          </div>

          <button className="md:hidden text-slate-900" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-2 px-6 md:hidden"
          >
            <div className="glass rounded-3xl p-6 flex flex-col gap-4">
              {['Hizmetler', 'Doktorlar', 'Galeri', 'Yorumlar', 'SSS'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-lg font-medium text-slate-900 py-2 border-b border-slate-100"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold mt-2">
                Randevu Al
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-brand-50 rounded-bl-[200px]" />
      <div className="absolute top-1/4 left-10 -z-10 w-64 h-64 bg-brand-200/30 blur-3xl rounded-full" />
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-brand-100 text-brand-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
              <CheckCircle2 className="w-4 h-4" />
              <span>Bursa'nın En Çok Tercih Edilen Kliniği</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-brand-950 leading-[1.1] mb-6 text-balance">
              Mükemmel <span className="text-brand-600 italic font-serif">Gülüşleri</span> Hassasiyetle Tasarlıyoruz.
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Bursa'da modern teknolojiyi sanatsal bakış açısıyla birleştiriyoruz. Size hak ettiğiniz sağlıklı ve estetik gülüşü sunuyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 flex items-center justify-center gap-2 group">
                Ücretsiz Muayene Al
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                Sonuçlarımızı Görün
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-12 h-12 rounded-full border-4 border-white" alt="User" />
                ))}
              </div>
              <div>
                <div className="flex text-amber-400 mb-1">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm font-medium text-slate-600">5,000+ Mutlu Hasta Referansı</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Dental Clinic" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-12 top-1/4 z-20 glass p-6 rounded-3xl shadow-2xl hidden xl:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Önce Güven</p>
                  <p className="text-lg font-bold text-slate-900">%100 Sterilizasyon</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 bottom-1/4 z-20 glass p-6 rounded-3xl shadow-2xl hidden xl:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-brand-100 rounded-2xl flex items-center justify-center text-brand-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hızlı Çözüm</p>
                  <p className="text-lg font-bold text-slate-900">Aynı Gün Kron</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Uzmanlık Alanlarımız</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-950 mb-6">Her Gülüş İçin Kapsamlı Bakım</h3>
          <p className="text-lg text-slate-600">Rutin kontrollerden karmaşık restorasyonlara kadar, ihtiyaçlarınıza özel diş hekimliği hizmetleri sunuyoruz.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-2">
                    {service.icon}
                  </div>
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-brand-950 mb-4">{service.title}</h4>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                <button className="text-brand-600 font-bold flex items-center gap-2 group/btn">
                  Daha Fazla Bilgi 
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Doctors = () => {
  return (
    <section id="doctors" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=1000" 
                alt="Lead Dentist" 
                className="w-full aspect-square object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 z-20 bg-brand-600 text-white p-8 rounded-3xl shadow-2xl max-w-xs">
              <p className="text-3xl font-bold mb-1">15+</p>
              <p className="text-sm font-medium opacity-80">Klinik Deneyim ve Estetik Diş Hekimliği Uzmanlığı</p>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Uzmanımızla Tanışın</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-950 mb-6">Dr. Elif Yıldız</h3>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              Dr. Yıldız, Bursa'da estetik diş hekimliği alanında öncü isimlerden biridir. Sanatsal bakış açısını cerrahi hassasiyetle birleştirerek her hastasına özel çözümler üretir.
            </p>
            
            <div className="space-y-6 mb-10">
              {[
                "İstanbul Üniversitesi Diş Hekimliği Fakültesi Mezunu",
                "Uluslararası Oral İmplantologlar Kongresi Üyesi",
                "Dijital Gülüş Tasarımı (DSD) Uzmanı",
                "Estetik Diş Hekimliği Alanında Akademik Yayınlar"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center text-brand-600">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-lg font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl">
              Özgeçmişi İncele
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('all');
  
  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Değişimler</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-950">Gerçek Sonuçlar, Gerçek İnsanlar</h3>
          </div>
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
            {['hepsi', 'implant', 'lamine', 'orto'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all capitalize ${activeTab === tab ? 'bg-brand-600 text-white shadow-lg shadow-brand-200' : 'text-slate-500 hover:text-brand-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative rounded-[32px] overflow-hidden shadow-lg bg-white"
            >
              <div className="grid grid-cols-2 h-80">
                <div className="relative overflow-hidden border-r border-white/20">
                  <img src={`https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=400&sig=${i}`} className="w-full h-full object-cover" alt="Before" />
                  <div className="absolute top-4 left-4 glass px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">Önce</div>
                </div>
                <div className="relative overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400&sig=${i+10}`} className="w-full h-full object-cover" alt="After" />
                  <div className="absolute top-4 right-4 bg-brand-600 text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider">Sonra</div>
                </div>
              </div>
              <div className="p-6">
                <h4 className="text-xl font-bold text-brand-950 mb-1">Tam Gülüş Restorasyonu</h4>
                <p className="text-sm text-slate-500">Tedavi süresi: 4 ay</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Hasta Hikayeleri</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-950">Hastalarımız Ne Diyor?</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 relative"
            >
              <div className="flex text-amber-400 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-lg text-slate-700 mb-8 leading-relaxed italic">"{t.content}"</p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-2xl object-cover" />
                <div>
                  <p className="font-bold text-brand-950">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WHY_CHOOSE_US = [
  {
    title: "Modern Teknoloji",
    description: "En son dijital görüntüleme ve tedavi teknolojilerini kullanıyoruz.",
    icon: <Sparkles className="w-6 h-6" />
  },
  {
    title: "Uzman Kadro",
    description: "Alanında uzman ve deneyimli hekimlerimizle güvenilir hizmet sunuyoruz.",
    icon: <Stethoscope className="w-6 h-6" />
  },
  {
    title: "Konforlu Ortam",
    description: "Klinik korkunuzu yeneceğiniz, lüks ve huzurlu bir ortam tasarladık.",
    icon: <HeartPulse className="w-6 h-6" />
  },
  {
    title: "Kişiye Özel Yaklaşım",
    description: "Her hastamızın ihtiyacına özel tedavi planları oluşturuyoruz.",
    icon: <CheckCircle2 className="w-6 h-6" />
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Neden Biz?</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-950">Bursa'da Diş Sağlığının Adresi</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_US.map((item, i) => (
            <div key={i} className="p-8 rounded-[32px] bg-brand-50 border border-brand-100 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-600 mb-6 shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-brand-950 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GoogleMaps = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Konumumuz</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-950">Bize Kolayca Ulaşın</h3>
        </div>
        <div className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white h-[500px] relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48733.34446487532!2d28.93657732167968!3d40.23440800000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14ca169f448943e9%3A0x6335197f1f32a67f!2sFatih%20Sultan%20Mehmet%20Blv.%2C%20Nil%C3%BCfer%2FBursa!5e0!3m2!1str!2str!4v1710000000000!5m2!1str!2str" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Bursa İnci Diş Kliniği Konumu"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">Sorular</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-950">Sıkça Sorulan Sorular</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-8 text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xl font-bold text-brand-950">{faq.question}</span>
                  {openIndex === i ? <Minus className="text-brand-600" /> : <Plus className="text-brand-600" />}
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-8 pt-0 text-lg text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SmileAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chat]);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;

    const userMsg = message;
    setMessage('');
    setChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const aiResponse = await getSmileConsultation(userMsg);
      setChat(prev => [...prev, { role: 'ai', text: aiResponse || "I'm sorry, I couldn't process that. Please try again." }]);
    } catch (error) {
      console.error(error);
      setChat(prev => [...prev, { role: 'ai', text: "Our AI consultant is currently resting. Please call us directly!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[380px] h-[500px] glass rounded-[32px] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-brand-600 p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold">Gülüş Asistanı</p>
                  <p className="text-xs opacity-80">AI Destekli Danışmanlık</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
              {chat.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-slate-500 text-sm">Tedavilerimiz, fiyatlandırma hakkında soru sorabilir veya diş sağlığı endişelerinizi paylaşabilirsiniz.</p>
                </div>
              )}
              {chat.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${m.role === 'user' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-100 p-4 rounded-2xl flex gap-1">
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 bg-white">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Sorunuzu yazın..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="bg-brand-600 text-white p-2 rounded-xl hover:bg-brand-700 disabled:opacity-50"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
      >
        {isOpen ? <X className="w-8 h-8" /> : <MessageSquareText className="w-8 h-8 group-hover:rotate-12 transition-transform" />}
      </button>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-sm font-bold text-brand-600 uppercase tracking-[0.2em] mb-4">İletişim</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-950 mb-8">Yeni Gülüşünüz İçin Hazır Mısınız?</h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-xl text-brand-950 mb-1">Konumumuz</p>
                  <p className="text-slate-600">Nilüfer, Fatih Sultan Mehmet Bulvarı<br />Bursa, Türkiye</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-xl text-brand-950 mb-1">Telefon</p>
                  <p className="text-slate-600">+90 (224) 000 00 00</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-xl text-brand-950 mb-1">E-posta</p>
                  <p className="text-slate-600">bilgi@incidisklinigi.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 hover:bg-brand-600 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Ad Soyad</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Ahmet Yılmaz" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">E-posta</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="ahmet@ornek.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">İlgilendiğiniz Hizmet</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500 appearance-none">
                  <option>Dental İmplant</option>
                  <option>Ortodonti</option>
                  <option>Gülüş Tasarımı</option>
                  <option>Genel Kontrol</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Mesajınız</label>
                <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand-500" placeholder="Size nasıl yardımcı olabiliriz?"></textarea>
              </div>
              <button className="w-full bg-brand-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200">
                Mesaj Gönder
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center text-white">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight">BURSA<span className="font-light text-brand-500">İNCİDİŞ</span></span>
            </div>
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              Lüks, teknoloji ve şefkatli bakım yoluyla diş hekimliği deneyimini yeniden tanımlıyoruz. Mükemmel gülüşe yolculuğunuz burada başlıyor.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-xl mb-8">Hızlı Bağlantılar</h4>
            <ul className="space-y-4 text-slate-400">
              {['Hizmetler', 'Doktorlar', 'Galeri', 'Yorumlar', 'SSS'].map(item => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="hover:text-brand-400 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-8">Çalışma Saatleri</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex justify-between"><span>Pzt - Cum</span> <span>09:00 - 18:00</span></li>
              <li className="flex justify-between"><span>Cumartesi</span> <span>10:00 - 16:00</span></li>
              <li className="flex justify-between"><span>Pazar</span> <span className="text-brand-500">Kapalı</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 Bursa İnci Diş Kliniği. Tüm hakları saklıdır.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-brand-100 selection:text-brand-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Doctors />
        <Gallery />
        <Testimonials />
        <FAQ />
        <GoogleMaps />
        <Contact />
      </main>
      <Footer />
      <SmileAssistant />
    </div>
  );
}
