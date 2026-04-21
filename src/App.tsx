import { motion } from "motion/react";
import { 
  Sparkles, 
  Heart, 
  MapPin, 
  Clock, 
  Instagram, 
  Phone, 
  Scissors, 
  Star, 
  Gift, 
  Crown,
  Menu,
  X
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useScroll, useTransform } from "motion/react";

const services = [
  {
    title: "Glan Day",
    description: "Um dia inteiro só para ela — com mimos, glitter e cuidado do começo ao fim. Porque algumas princesas merecem um reino só seu.",
    icon: <Star className="w-6 h-6" />,
  },
  {
    title: "Spa Party",
    description: "A festa mais especial que ela já teve — e as amigas também nunca irão esquecer. 4 horas de beleza, risadas e boas memórias que vão durar muito mais do que o bolo e uma festa padrão.",
    icon: <Gift className="w-6 h-6" />,
  },
  {
    title: "Dia Mãe e Filha",
    description: "Uma hora e meia só de vocês duas — cuidado, risada e conexão de verdade. Porque às vezes o maior presente que você dá pra a sua filha é a sua presença.",
    icon: <Heart className="w-6 h-6" />,
  },
];

const galleryImages = [
  "https://picsum.photos/seed/spakids1/800/800",
  "https://picsum.photos/seed/spakids2/800/800",
  "https://picsum.photos/seed/spakids3/800/800",
  "https://picsum.photos/seed/spakids4/800/800",
  "https://picsum.photos/seed/spakids5/800/800",
  "https://picsum.photos/seed/spakids6/800/800",
];

const SubSectionImage = ({ src, alt, index }: any) => {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <div className="aspect-[16/9] md:aspect-[4/3] rounded-3xl overflow-hidden neumorphic-shadow border-4 border-white/50 relative group">
      <img 
        src={imgSrc} 
        alt={alt} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        referrerPolicy="no-referrer"
        onError={() => setImgSrc(`https://picsum.photos/seed/spa-fallback-${index}/800/600`)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-spa-pink-vibrant/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    </div>
  );
};

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const videoY = useTransform(scrollYProgress, [0, 0.3], ["0%", "-30%"]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.1, 0.3, 0.4], [0, 1, 1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { name: "Início", id: "início", icon: <Star className="w-3 h-3" /> },
    { name: "Sobre", id: "sobre", icon: <Heart className="w-3 h-3" /> },
    { name: "Serviços", id: "serviços", icon: <Sparkles className="w-3 h-3" /> },
    { name: "Contato", id: "contato", icon: <Phone className="w-3 h-3" /> },
  ];

  return (
    <div ref={containerRef} className="min-h-screen selection:bg-spa-pink-medium selection:text-white">
      {/* Background Video Transition - Bubbles */}
      <motion.div 
        style={{ y: videoY, opacity: videoOpacity }}
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover"
        >
          <source src="https://files.antigravity.lat/ais-dev-3fhky6knlyve6g7bgikz5q-213313795412.us-east5.run.app/99066601-5264-469b-8777-626244ab94f7.mp4" type="video/mp4" />
        </video>
        {/* Subtle overlay to blend with the theme */}
        <div className="absolute inset-0 bg-spa-pink-soft/10 backdrop-blur-[2px]"></div>
      </motion.div>

      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("início")}
          >
            <div className="flex flex-col leading-none">
              <span className="text-sm tracking-[0.2em] uppercase font-bold text-spa-pink-vibrant">
                Mimos & Glamour
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-spa-pink-vibrant/60">
                Kids Spa
              </span>
            </div>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium hover:text-spa-pink-vibrant transition-colors tracking-wide uppercase flex items-center gap-2 group"
              >
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-spa-pink-vibrant">
                  {item.icon}
                </span>
                {item.name}
              </button>
            ))}
            <a 
              href="https://wa.me/5521972481587" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-spa-pink-vibrant text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-widest font-bold shadow-lg shadow-spa-pink-vibrant/20 hover:scale-105 transition-all text-center"
            >
              Falar com a gente
            </a>
          </div>

          <button 
            className="md:hidden text-spa-pink-vibrant"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
        >
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.id)}
              className="text-2xl font-serif text-spa-pink-vibrant flex items-center gap-4"
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </motion.div>
      )}

      {/* Hero Section */}
      <section id="início" className="relative h-screen flex items-center justify-center overflow-hidden pt-20 z-10">
        <div className="absolute inset-0 z-0 bg-spa-pink-soft/80">
          <img 
            src="https://picsum.photos/seed/kidsspahero/1920/1080?blur=4" 
            alt="Spa background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-spa-pink-soft/30 to-spa-pink-soft"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-serif font-light mb-10 leading-[1.2] text-spa-pink-vibrant text-center">
              Criando Doces <br />
              <span className="italic">Memórias.</span>
            </h1>

            <p className="text-lg md:text-xl text-spa-ink/70 max-w-2xl mx-auto font-normal leading-relaxed">
              Experiências premium de bem-estar, autocuidado e memórias afetivas 
              inesquecíveis para crianças em Vila Valqueire.
            </p>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div 
          animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute bottom-20 left-10 text-spa-pink-medium"
        >
          <Heart className="w-8 h-8 fill-current" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-40 right-20 text-spa-gold"
        >
          <Sparkles className="w-10 h-10" />
        </motion.div>
      </section>

      {/* Intro / About */}
      <section id="sobre" className="py-24 bg-white/10 backdrop-blur-sm z-10 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative flex flex-col gap-8"
            >
              {[
                "https://drive.google.com/thumbnail?id=1z0SBBFRrHgEzvICG6JFmlZCZyma2yPwL&sz=w1000",
                "https://drive.google.com/thumbnail?id=1XFRNIoc7QvsqQxEXTRjH-OpqqdNT9uIU&sz=w1000",
                "https://drive.google.com/thumbnail?id=1y2dVx6P30tSsBpAFKZKnCKFDR85BwbMw&sz=w1000"
              ].map((img, idx) => (
                <SubSectionImage key={idx} src={img} alt={`Momento Spa ${idx + 1}`} index={idx} />
              ))}
              
              <div className="absolute -bottom-6 -left-6 p-6 glass-card rounded-3xl neumorphic-shadow z-20 max-w-[200px] hidden md:block">
                <p className="text-[10px] uppercase font-bold text-spa-pink-vibrant mb-1 tracking-widest">Experiência</p>
                <p className="text-sm font-semibold text-spa-pink-vibrant italic font-serif">"Memórias que duram para sempre."</p>
              </div>
              <div className="absolute top-1/2 -right-12 w-48 h-48 bg-spa-pink-medium/20 rounded-full -z-10 blur-3xl"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-3 py-1 bg-spa-pink-medium/40 text-spa-pink-vibrant text-[10px] font-bold uppercase tracking-[0.2em] rounded-full mb-6">
                Premiado com 5.0 no Google
              </span>
              <h3 className="text-4xl md:text-6xl font-serif font-light text-spa-pink-vibrant mb-8 leading-tight">
                Mimos, Glamour e <br /><span className="italic">Doces Memórias.</span>
              </h3>
              <p className="text-spa-ink/70 mb-8 leading-relaxed text-lg font-normal">
                O Mimos e Glamour Kids Spa é um espaço encantador dedicado ao bem-estar 
                infantil, onde cada detalhe foi planejado para celebrar a infância com 
                delicadeza e sofisticação.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60">Localização</h4>
                  <p className="text-sm">Rua das Margaridas, 388<br/>Vila Valqueire, RJ</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60">Funcionamento</h4>
                  <p className="text-sm">Segunda a Domingo<br/>09:00h – 19:00h</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-24 bg-white/20">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-spa-pink-vibrant/60 mb-4">Menu de Serviços</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-light text-spa-pink-vibrant mb-4">Nossos Serviços Atuais</h3>
            <p className="text-spa-ink/60 max-w-2xl mx-auto italic font-serif text-xl">
              "Cada detalhe sustentado pelo carinho e cuidado."
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/40 glass-card p-10 rounded-2xl text-center hover:bg-white/60 transition-all hover:-translate-y-2 group neumorphic-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-spa-pink-soft to-white neumorphic-shadow flex items-center justify-center text-spa-pink-vibrant mx-auto mb-8">
                {service.icon}
              </div>
              <h4 className="text-2xl font-serif font-medium mb-4 text-spa-pink-vibrant">{service.title}</h4>
              <p className="text-spa-ink/60 font-normal leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-spa-pink-vibrant">
        <div className="absolute inset-0 z-0">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_white_1.5px,_transparent_1.5px)] bg-[length:24px_24px]"></div>
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-white">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div className="relative group">
              <h2 className="text-4xl md:text-6xl font-serif italic mb-8 text-center leading-tight" style={{ color: '#FFFBDE' }}>
                Reserve já o seu <br />Momento Especial!
              </h2>
              <div className="rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl border-4 border-white/20 aspect-[4/3] relative">
                <img 
                  src="https://drive.google.com/thumbnail?id=1904A9mnbPWc8Pm5ngONIZKRxDfFMOM3i&sz=w1000" 
                  alt="Momento Especial" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spa-pink-vibrant/40 to-transparent"></div>
              </div>
            </div>
            
            <div className="bg-white text-left p-8 md:p-12 rounded-[40px] md:rounded-[60px] shadow-2xl">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 ml-4">Nome</label>
                    <input 
                      type="text" 
                      placeholder="Como se chama?" 
                      className="w-full px-6 py-4 bg-spa-pink-soft/20 rounded-full border border-spa-pink-medium/10 focus:outline-none focus:ring-2 focus:ring-spa-pink-vibrant/20 transition-all font-medium text-spa-ink"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 ml-4">Whatsapp</label>
                    <input 
                      type="tel" 
                      placeholder="(21) 00000-0000" 
                      className="w-full px-6 py-4 bg-spa-pink-soft/20 rounded-full border border-spa-pink-medium/10 focus:outline-none focus:ring-2 focus:ring-spa-pink-vibrant/20 transition-all font-medium text-spa-ink"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 ml-4">Como ficou sabendo de nós?</label>
                    <div className="relative">
                      <select 
                        className="w-full px-6 py-4 bg-spa-pink-soft/20 rounded-full border border-spa-pink-medium/10 focus:outline-none focus:ring-2 focus:ring-spa-pink-vibrant/20 transition-all font-medium text-spa-ink appearance-none cursor-pointer"
                      >
                        <option value="" disabled selected>Selecione uma opção</option>
                        <option value="google">Google</option>
                        <option value="instagram">Instagram</option>
                        <option value="amiga">Indicação de uma amiga</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-spa-pink-vibrant">
                        <Star className="w-4 h-4 fill-current" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
                  <a 
                    href="https://wa.me/5521972481587" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-spa-pink-soft/30 text-spa-pink-vibrant px-12 py-5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold border border-spa-pink-medium/10 hover:bg-spa-pink-soft/50 transition-all text-center"
                  >
                    Quero mais informações
                  </a>
                  <a 
                    href="https://wa.me/5521972481587" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-spa-pink-vibrant text-white px-12 py-5 rounded-full text-[11px] uppercase tracking-[0.2em] font-bold shadow-lg shadow-spa-pink-vibrant/20 hover:scale-[1.02] transition-all text-center"
                  >
                    Quero agendar já
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contato & Localização */}
      <section id="contato" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass-card rounded-[80px] p-8 md:p-16 neumorphic-shadow flex flex-col md:flex-row gap-16 overflow-hidden relative">
            <div className="flex-1 z-10">
              <h2 className="text-[10px] uppercase tracking-[0.4em] font-bold text-spa-pink-vibrant/60 mb-4">Onde Nos Encontrar</h2>
              <h3 className="text-4xl font-serif font-light text-spa-pink-vibrant mb-10">Venha conhecer o <span className="italic">Nosso Espaço</span></h3>
              
              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-white neumorphic-shadow flex items-center justify-center text-spa-pink-vibrant shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 mb-1">Endereço</h4>
                    <p className="text-spa-ink/70 font-normal">R. das Margaridas, 388 - Vila Valqueire<br />Rio de Janeiro - RJ, 21330-530</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-white neumorphic-shadow flex items-center justify-center text-spa-pink-vibrant shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 mb-1">Horários</h4>
                    <p className="text-spa-ink/70 font-normal">Segunda a Domingo: 09:00 – 19:00</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-white neumorphic-shadow flex items-center justify-center text-spa-pink-vibrant shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 mb-1">WhatsApp</h4>
                    <a 
                      href="https://wa.me/5521972481587" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-spa-pink-vibrant font-medium text-xl hover:scale-105 transition-transform cursor-pointer origin-left inline-block"
                    >
                      (21) 97248-1587
                    </a>
                  </div>
                </div>

                <div className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-white neumorphic-shadow flex items-center justify-center text-spa-pink-vibrant shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-spa-pink-vibrant/60 mb-1">Instagram</h4>
                    <a href="https://instagram.com/mimoseglamourkidsspa" target="_blank" rel="noopener noreferrer" className="text-spa-pink-vibrant font-medium text-lg hover:scale-105 transition-transform cursor-pointer origin-left inline-block uppercase tracking-wider">
                      @mimoseglamourkidsspa
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 min-h-[400px] rounded-[60px] overflow-hidden neumorphic-shadow relative z-10 border border-white/40">
              <div className="absolute inset-0 bg-spa-pink-medium/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-16 h-16 bg-white rounded-full neumorphic-shadow flex items-center justify-center mx-auto mb-6">
                    <MapPin className="w-8 h-8 text-spa-pink-vibrant animate-bounce" />
                  </div>
                  <p className="text-spa-pink-vibrant font-medium italic font-serif text-lg">Vila Valqueire</p>
                  <button className="mt-6 px-8 py-3 bg-white text-[10px] uppercase tracking-widest font-bold rounded-full neumorphic-shadow text-spa-pink-vibrant">
                    Abrir Google Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-white/40 border-t border-spa-pink-medium/20 text-spa-pink-vibrant text-center">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-spa-ink/40 text-[10px] uppercase tracking-widest font-bold">
            &copy; 2026 Mimos e Glamour Kids Spa. Espaço Premium de Bem-estar.
          </p>
        </div>
      </footer>
    </div>
  );
}
