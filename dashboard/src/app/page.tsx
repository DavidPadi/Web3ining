import { Shield, Zap, Target, BookOpen, Code, Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10" />

        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-pulse">
            <Zap className="w-3 h-3 fill-primary" /> Próxima Generación de Formación Web3
          </div>

          <h1 className="text-6xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            Aprende a hackear la <span className="text-primary italic">Web3</span>. de verdad.
          </h1>

          <p className="text-xl text-foreground/60 max-w-2xl mx-auto mb-10 leading-relaxed text-balance">
            La plataforma definitiva para formación avanzada en ciberseguridad Web3.
            Sin instalaciones complejas: despliega retos reales en un click y domina el mundo DeFi.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-xl neo-shadow hover:scale-105 transition-all text-lg flex items-center justify-center gap-2">
              Explorar Retos <Target className="w-5 h-5" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-xl hover:bg-white/5 transition-all text-lg flex items-center justify-center gap-2">
              Ver Demo <Zap className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Stats / Features */}
      <section className="py-20 bg-black/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">0 Setup</div>
              <p className="text-foreground/40 italic">Infraestructura local vía Docker. Todo incluido.</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">100% Práctico</div>
              <p className="text-foreground/40 italic">Hacks reales del pasado recreados para ti.</p>
            </div>
            <div className="space-y-4">
              <div className="text-4xl font-bold text-white">N Retos</div>
              <p className="text-foreground/40 italic">Escalabilidad infinita con nuestra IA de seguridad.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Challenge */}
      <section className="py-32 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="flex-1 space-y-8">
            <h2 className="text-4xl font-bold flex items-center gap-4">
              <Shield className="text-primary w-8 h-8" /> Tu primer laboratorio
            </h2>
            <div className="glass p-8 rounded-2xl space-y-6 neon-border">
              <div className="inline-block px-3 py-1 rounded-md bg-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20">
                Easy - Control de Acceso
              </div>
              <h3 className="text-3xl font-bold text-white leading-tight">El Cajero de Cristal: <br />Robando Fondos Públicos</h3>
              <p className="text-foreground/60 leading-relaxed">
                Descubre cómo un simple descuido en la visibilidad de una función puede vaciar
                todo un banco descentralizado. Un reto inspirado en vulnerabilidades históricas.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-background" />
                  <div className="w-8 h-8 rounded-full bg-zinc-700 border-2 border-background" />
                  <div className="w-8 h-8 rounded-full bg-zinc-600 border-2 border-background" />
                </div>
                <span className="text-xs text-foreground/40 font-medium">+150 hackers lo han superado</span>
              </div>
              <button className="w-full py-4 bg-white text-black font-extrabold rounded-xl hover:bg-neutral-200 transition-all flex items-center justify-center gap-2">
                Iniciar Laboratorio <Zap className="w-5 h-5 fill-black" />
              </button>
            </div>
          </div>

          <div className="flex-1 w-full max-w-lg aspect-square glass rounded-3xl p-4 relative flex items-center justify-center">
            {/* Abstract Visualization of the Lab */}
            <div className="absolute inset-x-0 bottom-10 px-8">
              <div className="bg-black/80 rounded-lg p-4 border border-white/10 font-mono text-[10px] space-y-1">
                <div className="text-primary tracking-widest uppercase mb-2 font-bold opacity-50">Log de Transacciones</div>
                <div className="text-white/80"><span className="text-green-400">✓</span> Deposito: 10 ETH de User1</div>
                <div className="text-white/80"><span className="text-green-400">✓</span> Deposito: 50 ETH de User2</div>
                <div className="text-accent border-l-2 border-accent pl-2 bg-accent/5 py-1">⚠️ Alerta: Llamada a retirarTodo() detectada...</div>
                <div className="text-white/40 italic">Inyectando exploit...</div>
              </div>
            </div>

            <div className="w-48 h-48 bg-primary/20 rounded-full blur-3xl absolute animate-pulse" />
            <div className="relative space-y-4 text-center">
              <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(99,102,241,0.5)]">
                <Terminal className="text-white w-10 h-10" />
              </div>
              <div className="text-sm font-bold text-white/50 uppercase tracking-widest">Entorno Docker Listo</div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 px-4 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <StepCard
              num="01"
              icon={<BookOpen className="w-6 h-6" />}
              title="Aprende"
              desc="Lee sobre la vulnerabilidad con guías interactivas."
            />
            <StepCard
              num="02"
              icon={<Code className="w-6 h-6" />}
              title="Analiza"
              desc="Inspecciona el código de los contratos en tiempo real."
            />
            <StepCard
              num="03"
              icon={<Zap className="w-6 h-6" />}
              title="Ataca"
              desc="Lanza el exploit contra la simulación local."
            />
            <StepCard
              num="04"
              icon={<Shield className="w-6 h-6" />}
              title="Domina"
              desc="Valida tu hack y gana medallas de formación."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function StepCard({ num, icon, title, desc }: { num: string, icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass p-6 rounded-2xl space-y-4 hover:border-primary/50 transition-colors group">
      <div className="flex items-center justify-between">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
          {icon}
        </div>
        <span className="text-4xl font-black text-white/5 opacity-0 group-hover:opacity-100 transition-all">{num}</span>
      </div>
      <h4 className="text-xl font-bold text-white">{title}</h4>
      <p className="text-sm text-foreground/40">{desc}</p>
    </div>
  )
}
