
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AIConsultant from './components/AIConsultant';
import { SERVICES, PORTFOLIO } from './constants';
import { Camera, Drone, Maximize, Instagram, Facebook, Twitter, ArrowRight, ExternalLink, MessageCircle, CheckCircle, Loader2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [filter, setFilter] = useState('Todos');
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // URL DE TU SCRIPT DE GOOGLE CONFIGURADA
  const WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzb4775biLVxXE6oZ6JzKvf-mNteoPbSjw28PJ63rreUCMjUtdg4yPI4aaOXNadOEViQQ/exec"; 

  const categories = ['Todos', 'Fotografía', 'FPV', '360', 'Arquitectura'];
  
  const filteredPortfolio = filter === 'Todos' 
    ? PORTFOLIO 
    : PORTFOLIO.filter(p => p.category === filter || (filter === 'Fotografía' && (p.category === 'Fotografía' || p.category === 'Arquitectura')));

  const logoUrl = "https://lh3.googleusercontent.com/pw/AP1GczOd7hXTzsx7OicE7a2ZrqmLnci2SQ3HsYgtVF63sKyMcQT5bAeNfdpqaGE6-X9RltRyCvqtju_HhOLvx9iRMuhl7ZzN7mtjFO1kvwUGsLpSUHFGbAM1qeX8ND1m9YYWrDYmlLYmfZgQsJzrr2aCaXDp=w1920-h541-s-no-gm?authuser=1";
  const whatsappNumber = "56998044743";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const handleServiceClick = (serviceId: string) => {
    let categoryToFilter = 'Todos';
    if (serviceId === 'fpv') categoryToFilter = 'FPV';
    if (serviceId === '360') categoryToFilter = '360';
    if (serviceId === 'pro-photo') categoryToFilter = 'Fotografía';

    setFilter(categoryToFilter);
    
    const selectionSection = document.getElementById('seleccion');
    if (selectionSection) {
      selectionSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    
    try {
      // Usamos un formulario tradicional oculto o fetch con modo no-cors para Google Scripts
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          Nombre: formData.name,
          Email: formData.email,
          Mensaje: formData.message
        })
      });

      // Dado que no-cors no permite leer la respuesta, asumimos éxito si no hay error de red
      // Google Apps Script suele tardar un poco en procesar, damos un respiro visual
      setTimeout(() => {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      }, 1000);
      
    } catch (error) {
      console.error("Error de conexión:", error);
      setFormStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-brand selection:text-black">
      <Navbar />
      
      <Hero />

      {/* Narrative Section */}
      <section className="py-40 px-6 border-b border-white/5 bg-zinc-900/20">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <span className="text-brand font-bold uppercase tracking-[0.3em] text-[10px]">La Evolución</span>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-outfit text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-zinc-200 mb-8">
                De la fijeza del obturador tradicional a la <span className="text-brand">libertad tridimensional</span>.
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl font-light max-w-3xl leading-relaxed">
                Nacimos en la fotografía profesional de alta precisión. Hoy, esa misma exigencia técnica evoluciona mediante drones FPV de control milimétrico y capturas 360 inmersivas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex justify-between items-end mb-24">
            <h3 className="font-outfit text-5xl md:text-7xl font-bold tracking-tighter uppercase italic opacity-20">Servicios</h3>
            <span className="text-zinc-500 text-xs tracking-widest hidden md:block uppercase">01 / Disciplinas Técnicas</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-l border-white/10">
            {SERVICES.map((service, index) => (
              <div key={service.id} className="group border-r border-b border-white/10 p-12 hover:bg-zinc-900 transition-colors duration-500">
                <div className="mb-16 opacity-40 group-hover:opacity-100 group-hover:text-brand transition-all flex justify-between items-start">
                  <span className="text-4xl font-outfit font-light">0{index + 1}</span>
                  {service.icon === 'Drone' && <Drone size={40} strokeWidth={1} />}
                  {service.icon === 'Maximize' && <Maximize size={40} strokeWidth={1} />}
                  {service.icon === 'Camera' && <Camera size={40} strokeWidth={1} />}
                </div>
                <h4 className="font-outfit text-3xl font-bold mb-6 tracking-tight uppercase">{service.title}</h4>
                <p className="text-zinc-400 font-light leading-relaxed mb-10 text-lg h-24">
                  {service.description}
                </p>
                <div className="pt-8 border-t border-white/5">
                  <button 
                    onClick={() => handleServiceClick(service.id)}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase hover:text-brand transition-colors"
                  >
                    Saber más <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="seleccion" className="py-32 px-6 bg-zinc-900/10 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
            <div>
              <h3 className="font-outfit text-5xl md:text-7xl font-bold tracking-tighter uppercase italic opacity-20 mb-4">La Selección</h3>
              <div className="flex flex-wrap gap-6 mt-8">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`text-xs font-bold uppercase tracking-widest transition-all pb-2 border-b-2 ${
                      filter === cat ? 'border-brand text-brand' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-zinc-500 text-xs tracking-widest hidden md:block uppercase">02 / Archivo Visual</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
            {filteredPortfolio.map((project) => (
              <div key={project.id} className="relative aspect-[4/5] overflow-hidden group bg-zinc-900">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-zinc-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center text-center p-12">
                  <span className="text-brand text-[10px] font-bold uppercase tracking-[0.3em] mb-4">{project.category}</span>
                  <h4 className="font-outfit text-3xl font-bold uppercase tracking-tighter mb-8">{project.title}</h4>
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-brand hover:border-brand hover:text-black transition-all cursor-pointer">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre-nosotros" className="py-40 px-6">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-24">
          <div className="lg:col-span-5 relative">
            <div className="aspect-[3/4] overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-1000">
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1200" 
                alt="Estudio" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-brand font-bold uppercase tracking-[0.3em] text-[10px] mb-12">El Estudio</span>
            <h3 className="font-outfit text-5xl md:text-7xl font-bold mb-12 leading-[1] tracking-tighter uppercase italic">
              Redefiniendo el<br />
              <span className="text-brand not-italic">Espacio Visual</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-zinc-400 font-light text-lg leading-relaxed">
              <p>
                UNAVISTA es un laboratorio de percepción que une la tecnología aeronáutica FPV con la pasión por el diseño.
              </p>
              <p>
                Especializados en capturar la esencia de estructuras y eventos con una precisión milimétrica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-40 px-6 bg-zinc-950 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
            <div>
              <h2 className="font-outfit text-6xl md:text-8xl font-bold tracking-tighter uppercase italic mb-12">Inicia un<br /><span className="text-brand not-italic">Proyecto</span></h2>
              <div className="space-y-12">
                <div>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">Correo</p>
                  <a href="mailto:contacto@unavista360.com" className="text-3xl md:text-4xl font-outfit hover:text-brand transition-colors text-glow text-break">contacto@unavista360.com</a>
                </div>
                <div>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">WhatsApp</p>
                  <a 
                    href={whatsappLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-3xl md:text-4xl font-outfit hover:text-brand transition-colors flex items-center gap-4 group"
                  >
                    +56 9 9804 4743
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/10 group-hover:border-brand group-hover:bg-brand/10 transition-all">
                      <MessageCircle size={18} />
                    </span>
                  </a>
                </div>
                <div className="flex gap-8 pt-8 border-t border-white/5 w-fit">
                  <a href="https://instagram.com/unavista360" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors flex items-center gap-2 group">
                    <Instagram />
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">@unavista360</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 p-12 border border-white/5 rounded-sm min-h-[500px] flex flex-col justify-center relative">
              {formStatus === 'success' ? (
                <div className="text-center space-y-8 animate-in fade-in zoom-in duration-500">
                  <div className="flex justify-center">
                    <CheckCircle size={80} className="text-brand" strokeWidth={1} />
                  </div>
                  <h4 className="font-outfit text-4xl font-bold uppercase tracking-tighter">¡Registro Exitoso!</h4>
                  <p className="text-zinc-400 font-light text-lg">
                    Tu mensaje ha sido enviado directamente a nuestra base de datos en Google Sheets. Nos pondremos en contacto contigo pronto.
                  </p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="text-brand text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors border-b border-brand pb-1"
                  >
                    Enviar otro mensaje
                  </button>
                </div>
              ) : (
                <form className="space-y-10" onSubmit={handleSubmit}>
                  {formStatus === 'error' && (
                    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-sm">
                      <AlertCircle size={18} />
                      <p>Error al conectar con Google Cloud. Por favor intenta de nuevo.</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="relative border-b border-white/10 focus-within:border-brand transition-colors">
                      <input 
                        required
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Nombre" 
                        className="w-full bg-transparent py-4 text-xl outline-none placeholder:text-zinc-700 transition-all" 
                      />
                    </div>
                    <div className="relative border-b border-white/10 focus-within:border-brand transition-colors">
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Email" 
                        className="w-full bg-transparent py-4 text-xl outline-none placeholder:text-zinc-700 transition-all" 
                      />
                    </div>
                  </div>
                  <div className="relative border-b border-white/10 focus-within:border-brand transition-colors pt-10">
                    <textarea 
                      required
                      rows={4} 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Cuéntanos sobre tu visión..." 
                      className="w-full bg-transparent py-4 text-xl outline-none placeholder:text-zinc-700 transition-all resize-none"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={formStatus === 'loading'}
                    className="w-full py-8 bg-brand text-black font-bold uppercase tracking-[0.4em] text-xs hover:bg-brand-light transition-all flex justify-center items-center gap-4 disabled:opacity-50"
                  >
                    {formStatus === 'loading' ? (
                      <>Sincronizando... <Loader2 size={16} className="animate-spin" /></>
                    ) : (
                      <>Enviar a Google Drive <ArrowRight size={16} /></>
                    )}
                  </button>
                  <p className="text-[9px] text-zinc-600 uppercase tracking-widest text-center">
                    Conexión Directa vía Google Apps Script
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-white/5 bg-zinc-950">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
           <img src={logoUrl} alt="Logo" className="h-10 w-auto opacity-50" />
           <p>© 2026 UNAVISTA FOTOGRAFIA Y PUBLICIDAD SPA</p>
        </div>
      </footer>

      <AIConsultant />
    </div>
  );
};

export default App;
