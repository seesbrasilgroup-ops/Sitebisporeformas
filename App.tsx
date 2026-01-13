import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Section, { SectionHeader } from './components/Section';
import Logo from './components/Logo';
import { SERVICES, STATS, TEAM, TESTIMONIALS, PROJECTS } from './constants';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Star, MapPin, Phone, Mail, Instagram, Linkedin, Quote, Paperclip } from 'lucide-react';

// Animation Variants
const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const App: React.FC = () => {
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    } else {
      setFileName('');
    }
  };

  return (
    <div className="bg-white min-h-screen text-gray-800">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
            alt="Construction Site" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 to-brand-darkBlue/80 mix-blend-multiply" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeIn} className="inline-block px-4 py-2 bg-brand-orange/20 border border-brand-orange/30 rounded-full mb-6">
              <span className="text-brand-orange font-bold uppercase tracking-wider text-sm">Especialistas em Obras & Reformas</span>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              Transformamos <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-400">Sonhos Sólidos</span> <br/>
              em Realidade.
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-gray-200 text-lg md:text-xl mb-8 max-w-xl leading-relaxed">
              Mais de 6 anos de excelência em engenharia e reformas. Fundamentados na inovação e rigor técnico para entregar resultados que superam expectativas.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-brand-orange text-white px-8 py-4 rounded-full font-bold text-lg text-center hover:bg-brand-lightOrange transition-all shadow-lg hover:shadow-brand-orange/40 hover:-translate-y-1">
                Solicitar Orçamento
              </a>
              <a href="#portfolio" className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg text-center hover:bg-white hover:text-brand-blue transition-all">
                Ver Nosso Portfólio
              </a>
            </motion.div>
          </motion.div>

          {/* Hero Stats Card (Floating) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="hidden md:block bg-white p-8 rounded-2xl shadow-2xl shadow-black/20"
          >
            <h3 className="text-brand-blue font-bold text-xl mb-6">Por que a Bispo Reformas?</h3>
            <div className="space-y-6">
              {STATS.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-brand-gray rounded-xl flex items-center justify-center text-brand-orange font-bold text-2xl shadow-inner">
                    {stat.value}
                  </div>
                  <div>
                    <p className="font-bold text-gray-800 text-lg">{stat.label}</p>
                    <div className="flex text-yellow-400 text-xs">
                      {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT / VALUES SECTION */}
      <Section id="about" className="relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* Video Embed */}
              <div className="rounded-2xl shadow-2xl overflow-hidden aspect-video bg-black">
                <iframe 
                  src="https://player.vimeo.com/video/1153943557?badge=0&autopause=0&player_id=0&app_id=58479&background=1&autoplay=1&loop=1&muted=1&controls=0" 
                  className="w-full h-full"
                  frameBorder="0" 
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" 
                  title="Sobre a Bispo Reformas"
                ></iframe>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-brand-orange text-white p-8 rounded-xl hidden md:block">
                <p className="font-display font-bold text-4xl mb-1">6+</p>
                <p className="text-sm font-medium opacity-90">Anos no <br/>Mercado</p>
              </div>
            </div>
          </motion.div>
          
          <div>
            <SectionHeader 
              title="Sobre a Bispo Reformas" 
              subtitle="Nossa missão é elevar o potencial de cada projeto, entregando reformas e construções que superam expectativas."
              align="left"
            />
            <div className="space-y-6">
              {[
                "Excelência e Dedicação Única em cada projeto.",
                "Qualidade Intransigente nos materiais e execução.",
                "Foco Total na Satisfação do Cliente.",
                "Transparência e Integridade profissional."
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="text-brand-orange shrink-0 mt-1" size={20} />
                  <p className="text-gray-700 font-medium text-lg">{item}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-10">
               <a href="#contact" className="text-brand-blue font-bold text-lg flex items-center gap-2 hover:gap-4 transition-all group">
                 Conheça nossa história <ArrowRight className="text-brand-orange group-hover:text-brand-blue" />
               </a>
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES SECTION */}
      <Section id="services" dark>
        <SectionHeader 
          title="Nossos Serviços" 
          subtitle="Soluções completas em construção civil e manutenção para residências e empresas."
        />
        
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={fadeIn}
              className="bg-white p-8 rounded-2xl shadow-lg hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border-b-4 border-transparent hover:border-brand-orange group"
            >
              <div className="w-14 h-14 bg-brand-blue/10 rounded-xl flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                <service.icon size={28} strokeWidth={2} />
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* PORTFOLIO SECTION */}
      <Section id="portfolio">
        <SectionHeader 
          title="Trabalhos Realizados" 
          subtitle="Confira alguns dos nossos projetos recentes executados com excelência."
        />

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-brand-orange font-bold text-sm uppercase tracking-wider mb-2">{project.category}</span>
                <h3 className="text-white text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-blue font-bold border border-brand-blue/20 px-8 py-3 rounded-full hover:bg-brand-blue hover:text-white transition-colors">
            <Instagram size={20} /> Ver mais no Instagram
          </a>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section id="testimonials" dark>
        <SectionHeader title="O Que Dizem Nossos Clientes" />
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="bg-white p-8 rounded-2xl shadow-lg relative"
            >
              <Quote className="absolute top-8 right-8 text-brand-gray/50 rotate-180" size={60} />
              <div className="flex text-brand-orange mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 italic mb-6 relative z-10">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-brand-blue">{t.author}</h4>
                <p className="text-sm text-gray-500">{t.type}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* TEAM SECTION */}
      <Section id="team">
        <SectionHeader 
          title="Nossa Equipe" 
          subtitle="Profissionais qualificados que fazem a diferença em cada detalhe." 
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-shadow"
            >
              <div className="h-64 overflow-hidden bg-brand-gray">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-brand-blue">{member.name}</h3>
                <p className="text-brand-orange text-sm font-semibold mb-3 uppercase">{member.role}</p>
                <p className="text-gray-500 text-sm mb-4">{member.description}</p>
                {member.social && (
                  <div className="flex items-center gap-2 text-brand-blue text-sm font-medium">
                    <Instagram size={16} /> {member.social}
                  </div>
                )}
                {member.contact && (
                  <div className="flex items-center gap-2 text-brand-blue text-sm font-medium">
                    <Phone size={16} /> {member.contact}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA / CONTACT SECTION */}
      <Section id="contact" className="bg-brand-blue" dark={false}>
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Contact Info (Left) */}
          <div className="lg:w-5/12 bg-brand-darkBlue p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
            
            <div>
              <h3 className="text-3xl font-display font-bold mb-6">Vamos conversar?</h3>
              <p className="text-blue-100 mb-10 text-lg">
                Seu projeto merece a melhor execução. Entre em contato para um orçamento detalhado e sem compromisso.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <Phone className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Ligue para nós</p>
                    <p className="font-bold text-lg">(11) 99313-2994</p>
                    <p className="font-bold text-lg">(11) 95987-7798</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <Mail className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Envie um email</p>
                    <p className="font-bold text-lg">bisporeforma@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <MapPin className="text-brand-orange" />
                  </div>
                  <div>
                    <p className="text-sm text-blue-200">Área de Atuação</p>
                    <p className="font-bold text-lg">São Paulo e Região</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
               <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                 <Instagram size={20} />
               </a>
               <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                 <Linkedin size={20} />
               </a>
            </div>
          </div>

          {/* Form (Right) */}
          <div className="lg:w-7/12 p-10 md:p-14 bg-white">
             <h3 className="text-2xl font-bold text-brand-blue mb-2">Solicite um Orçamento</h3>
             <p className="text-gray-500 mb-8">Preencha o formulário abaixo e retornaremos em até 24h.</p>
             
             <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Mensagem enviada! Entraremos em contato em breve.'); }}>
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-gray-700">Seu Nome</label>
                   <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Nome completo" />
                 </div>
                 <div className="space-y-2">
                   <label className="text-sm font-semibold text-gray-700">Seu Telefone</label>
                   <input required type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="(11) 99999-9999" />
                 </div>
               </div>
               
               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Tipo de Serviço</label>
                 <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all text-gray-600">
                   <option>Reforma Residencial</option>
                   <option>Construção Civil</option>
                   <option>Elétrica / Hidráulica</option>
                   <option>Drywall / Pintura</option>
                   <option>Outros</option>
                 </select>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Detalhes do Projeto</label>
                 <textarea rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-transparent outline-none transition-all" placeholder="Descreva brevemente o que você precisa..."></textarea>
               </div>

               <div className="space-y-2">
                 <label className="text-sm font-semibold text-gray-700">Anexar Planta ou Foto (Opcional)</label>
                 <div className="relative">
                   <input 
                     type="file" 
                     id="file-upload" 
                     className="hidden" 
                     onChange={handleFileChange}
                     accept="image/*,.pdf"
                   />
                   <label 
                     htmlFor="file-upload" 
                     className="flex items-center gap-3 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:border-brand-blue hover:ring-2 hover:ring-brand-blue/20 transition-all group"
                   >
                     <Paperclip className="text-brand-orange group-hover:scale-110 transition-transform" size={20} />
                     <span className={`flex-1 truncate ${fileName ? 'text-brand-blue font-medium' : 'text-gray-500'}`}>
                       {fileName || "Clique para adicionar um arquivo..."}
                     </span>
                   </label>
                 </div>
               </div>

               <button type="submit" className="w-full bg-brand-blue text-white font-bold py-4 rounded-lg shadow-lg hover:bg-brand-darkBlue hover:shadow-xl transition-all flex items-center justify-center gap-2 text-lg">
                 Enviar Solicitação <ArrowRight size={20} />
               </button>
             </form>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-brand-blue text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-1">
              <Logo light showSlogan />
              <p className="text-blue-200 text-sm leading-relaxed mt-6">
                Transformando sonhos em realidade sólida. Compromisso com a qualidade, prazo e a satisfação absoluta dos nossos clientes.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
              <ul className="space-y-3 text-blue-200">
                {['Início', 'Sobre Nós', 'Serviços', 'Obras', 'Contato'].map(item => (
                  <li key={item}><a href="#" className="hover:text-brand-orange transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Serviços</h4>
              <ul className="space-y-3 text-blue-200">
                {['Drywall & Pintura', 'Elétrica & Hidráulica', 'Reformas Gerais', 'Projetos de Arquitetura'].map(item => (
                  <li key={item}><a href="#" className="hover:text-brand-orange transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6">Atendimento</h4>
              <p className="text-blue-200 mb-2">Seg - Sex: 08:00 - 18:00</p>
              <p className="text-blue-200 mb-2">Sáb: 08:00 - 13:00</p>
              <a href="mailto:bisporeforma@gmail.com" className="text-brand-orange font-medium hover:underline">bisporeforma@gmail.com</a>
            </div>
          </div>
          
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-blue-300 text-sm">
            <p>&copy; {new Date().getFullYear()} Bispo Reformas. Todos os direitos reservados. Construindo o futuro.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;