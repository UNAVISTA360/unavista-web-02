
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const heroImageUrl = "https://lh3.googleusercontent.com/pw/AP1GczN46QhGHyQOfMfn7-13xrLhB62KHZue6mccEYbkUAMBWw4cWyuaKy6yIawhSVsOgEYGExnzQ_4wag5emIcs9eQGVcqLzUnNLChVwCyzgvy2YSqByL7yyhUJz1fzg3jgACMLTEv9vc-XL4C2dI5zLbbp=w1620-h911-s-no-gm?authuser=1";

  return (
    <section className="relative h-screen w-full flex flex-col justify-end overflow-hidden bg-zinc-950">
      {/* Background with parallax effect simulation */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-40 scale-105 animate-[pulse_20s_infinite_alternate]"
        style={{ backgroundImage: `url("${heroImageUrl}")` }}
      />
      
      {/* Sophisticated Gradient */}
      <div className="absolute inset-0 z-1 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />

      <div className="relative z-10 px-6 md:px-12 pb-32 max-w-[1600px] mx-auto w-full">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-12 bg-brand/50"></span>
            <span className="text-brand uppercase tracking-[0.5em] text-[10px] font-bold">
              ESTUDIO VISUAL AVANZADO
            </span>
          </div>
          
          <h1 className="font-outfit text-[13vw] md:text-[10vw] font-extrabold leading-[0.8] tracking-tighter-extreme text-white uppercase italic">
            Perspectiva<br />
            <span className="text-brand not-italic">Única</span>
          </h1>
          
          <div className="mt-16 flex flex-col md:flex-row md:items-end gap-12 w-full justify-between border-t border-white/5 pt-12">
            <p className="max-w-xl text-zinc-400 text-sm md:text-xl leading-relaxed font-light">
              Elevamos la cinematografía FPV y la fotografía 360 a un estándar arquitectónico. Capturamos lo extraordinario desde ángulos imposibles.
            </p>
            
            <div className="flex flex-col items-center gap-4 group cursor-pointer" onClick={() => document.getElementById('servicios')?.scrollIntoView({behavior: 'smooth'})}>
                <span className="text-[10px] uppercase tracking-widest text-zinc-500 group-hover:text-brand transition-colors">Explorar</span>
                <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-brand rounded-full animate-scroll"></div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blueprints lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-white/5 hidden xl:block"></div>
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-white/5 hidden xl:block"></div>
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/5 hidden xl:block"></div>
    </section>
  );
};

export default Hero;
