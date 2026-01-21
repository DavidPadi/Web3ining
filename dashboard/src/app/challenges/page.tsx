import Link from "next/link";
import fs from "fs";
import path from "path";
import { ArrowRight, Lock, Unlock, Zap, Shield, Target } from "lucide-react";

async function getChallenges() {
    // En un entorno docker, los retos estarían en esta ruta
    const challengesDir = path.join(process.cwd(), "..", "challenges");

    if (!fs.existsSync(challengesDir)) return [];

    const folders = fs.readdirSync(challengesDir);
    const challenges = folders.map(folder => {
        const setupPath = path.join(challengesDir, folder, "setup.json");
        if (fs.existsSync(setupPath)) {
            const content = fs.readFileSync(setupPath, "utf-8");
            return JSON.parse(content);
        }
        return null;
    }).filter(Boolean);

    return challenges;
}

export default async function ChallengesPage() {
    const challenges = await getChallenges();

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="mb-12 space-y-4">
                <h1 className="text-4xl font-bold tracking-tight">Laboratorios de Entrenamiento</h1>
                <p className="text-foreground/60 max-w-2xl text-balance text-lg">
                    Selecciona un escenario para desplegar tu entorno local de blockchain y comenzar la investigación.
                    Cada reto ha sido diseñado para enseñarte un concepto clave de la seguridad Web3.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges.map((challenge: any) => (
                    <div key={challenge.id} className="group relative glass p-1 rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300">
                        <Link href={`/challenges/${challenge.id}`} className="block p-6 space-y-6">
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/80 px-2 py-0.5 rounded bg-primary/10 border border-primary/20">
                                        {challenge.difficulty}
                                    </span>
                                    <h2 className="text-xl font-bold pt-2">{challenge.title}</h2>
                                </div>
                                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400">
                                    <Unlock className="w-5 h-5" />
                                </div>
                            </div>

                            <p className="text-sm text-foreground/50 leading-relaxed line-clamp-3">
                                {challenge.description}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="flex items-center gap-2">
                                    <Zap className="w-4 h-4 text-secondary" />
                                    <span className="text-xs font-medium text-foreground/40">{challenge.category}</span>
                                </div>
                                <div className="text-primary font-bold text-xs flex items-center gap-1 group-hover:gap-2 transition-all">
                                    Iniciar Lab <ArrowRight className="w-3 h-3" />
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}

                {/* Locked Challenges Placeholder */}
                {[1, 2].map((i) => (
                    <div key={i} className="glass p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4 opacity-40 grayscale">
                        <Lock className="w-8 h-8 text-foreground/20" />
                        <div className="space-y-2">
                            <div className="h-4 w-32 bg-white/5 rounded mx-auto" />
                            <div className="h-3 w-48 bg-white/5 rounded mx-auto" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">Próximamente</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
