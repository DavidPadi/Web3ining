"use client";

import { useState, useEffect } from "react";
import {
    Terminal,
    Code2,
    BookOpen,
    Play,
    ShieldCheck,
    Target,
    Terminal as TerminalIcon,
    Sparkles,
    Loader2
} from "lucide-react";

import InteractiveTerminal from "./InteractiveTerminal";

const SECURITY_TIPS: Record<string, { title: string; desc: string }> = {
    "access-control": {
        title: "Fallo de Control de Acceso",
        desc: "Las funciones 'public' que manejan fondos deben tener restricciones (ej: onlyOwner). Si no las tienen, cualquiera puede ejecutarlas."
    },
    "reentrancy": {
        title: "Ataque de Reentrada",
        desc: "Ocurre cuando un contrato envía fondos antes de actualizar su estado interno, permitiendo llamadas recursivas."
    },
    "visibility": {
        title: "Visibilidad de Funciones",
        desc: "Por defecto, las funciones son públicas. Asegúrate de usar 'internal' o 'private' para lógica sensible."
    }
};

function HintBox({ setup, status }: { setup: any; status: string }) {
    const [showHint, setShowHint] = useState(false);

    // Encontrar el tip relevante según los objetivos
    const currentTipKey = setup.training_flow.find((s: any) => s.visual_hint?.includes("tooltip:"))
        ?.visual_hint?.split(":")[1];

    const tip = currentTipKey ? SECURITY_TIPS[currentTipKey] : null;

    if (!tip || status === "hacked") return null;

    return (
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShieldCheck className="w-12 h-12 text-primary" />
            </div>
            <div className="flex items-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-tight">Pista de Seguridad</span>
            </div>

            {!showHint ? (
                <button
                    onClick={() => setShowHint(true)}
                    className="text-xs text-foreground/60 hover:text-primary transition-colors flex items-center gap-1"
                >
                    Revelar vulnerabilidad identificada...
                </button>
            ) : (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-300">
                    <h4 className="text-sm font-bold text-foreground">{tip.title}</h4>
                    <p className="text-xs text-foreground/70 leading-relaxed">
                        {tip.desc}
                    </p>
                </div>
            )}
        </div>
    );
}

interface ChallengeInterfaceProps {
    challengeId: string;
    setup: any;
    contractCode: string;
}

export default function ChallengeInterface({ challengeId, setup, contractCode }: ChallengeInterfaceProps) {
    const [isDeploying, setIsDeploying] = useState(false);
    const [isValidating, setIsValidating] = useState(false);
    const [contractAddress, setContractAddress] = useState<string | null>(null);
    const [status, setStatus] = useState<"idle" | "deployed" | "hacked" | "failed">("idle");
    const [error, setError] = useState<string | null>(null);

    const handleDeploy = async () => {
        setIsDeploying(true);
        setError(null);

        try {
            const res = await fetch("/api/challenges/deploy", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ challengeId })
            });

            const data = await res.json();

            if (data.success) {
                setContractAddress(data.address);
                setStatus("deployed");
            } else {
                throw new Error(data.error || "Error desconocido al desplegar");
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsDeploying(false);
        }
    };

    const handleValidate = async () => {
        if (!contractAddress) return;

        setIsValidating(true);
        setError(null);

        try {
            const res = await fetch("/api/challenges/validate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ challengeId, contractAddress })
            });

            const data = await res.json();

            if (data.status === "success") {
                setStatus("hacked");
            } else if (data.status === "failed") {
                setStatus("failed");
            } else {
                throw new Error(data.message || "Error en la validación");
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsValidating(false);
        }
    };

    return (
        <div className="flex-1 flex overflow-hidden">
            {/* Left Side: Instructions & Steps */}
            <aside className="w-1/3 border-r border-white/5 bg-black/20 overflow-y-auto p-6 space-y-8">
                <section className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 flex items-center gap-2">
                        <BookOpen className="w-4 h-4" /> Investigación
                    </h3>
                    <p className="text-sm text-foreground/70 leading-relaxed italic">
                        "{setup.description}"
                    </p>
                </section>

                <section className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-foreground/40 flex items-center gap-2">
                        <Target className="w-4 h-4" /> Objetivos
                    </h3>
                    <div className="space-y-4">
                        {setup.training_flow.map((step: any) => (
                            <div key={step.step} className="flex gap-4 group">
                                <div className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold transition-all ${status === "hacked"
                                    ? "bg-green-500/20 border-green-500 text-green-400"
                                    : "bg-white/5 border-white/10 text-foreground/40 group-hover:border-primary/50 group-hover:text-primary"
                                    }`}>
                                    {step.step}
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm text-foreground/80 leading-snug">
                                        {step.instruction}
                                    </p>
                                    {step.visual_hint && (
                                        <span className="text-[10px] text-primary/60 font-mono italic">
                                            Tip: {step.visual_hint}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="pt-8 border-t border-white/5 flex flex-col gap-4">
                    <HintBox setup={setup} status={status} />

                    <button
                        onClick={handleDeploy}
                        disabled={isDeploying || status === "deployed" || status === "hacked"}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${status === "deployed" || status === "hacked"
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : "bg-white text-black hover:bg-zinc-200"
                            } disabled:opacity-50`}
                    >
                        {isDeploying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                        {status === "deployed" || status === "hacked" ? "Lab Desplegado" : "Desplegar Lab"}
                    </button>

                    <button
                        onClick={handleValidate}
                        disabled={!contractAddress || isValidating || status === "hacked"}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-bold neo-shadow hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-30 disabled:grayscale disabled:hover:scale-100"
                    >
                        {isValidating ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
                        Validar Exploit
                    </button>
                </div>
            </aside>

            {/* Center/Right: Code & Terminal */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex-1 relative overflow-hidden flex flex-col">
                    <div className="bg-black/40 px-4 py-2 border-b border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Code2 className="w-4 h-4 text-primary" />
                            <span className="text-xs font-mono text-foreground/40 italic">{setup.blockchain_config.contract_to_deploy}</span>
                        </div>
                        <span className="text-[10px] text-zinc-600 font-mono italic">Sólo lectura</span>
                    </div>
                    <div className="flex-1 overflow-auto bg-[#050507] p-6 font-mono text-sm leading-relaxed text-foreground/80 scrollbar-hide">
                        {contractCode.split("\n").map((line, i) => {
                            const lineNum = i + 1;
                            const isHighlighted = setup.training_flow.some((s: any) => {
                                if (!s.visual_hint) return false;
                                return s.visual_hint.split(/\s*,\s*/).some((h: string) => h === `line-highlight:${lineNum}`);
                            });

                            return (
                                <div
                                    key={i}
                                    className={`flex gap-4 group ${isHighlighted ? "bg-primary/10 -mx-6 px-6 border-l-2 border-primary" : ""}`}
                                >
                                    <span className="w-8 shrink-0 text-right text-white/10 select-none group-hover:text-white/30 transition-colors">
                                        {lineNum}
                                    </span>
                                    <code className={isHighlighted ? "text-white font-bold" : ""}>
                                        {line || " "}
                                    </code>
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="h-64 border-t border-white/5 bg-[#0a0a0c] flex flex-col">
                    <div className="px-4 py-2 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Terminal className="w-3 h-3 text-secondary" />
                            <span className="text-[10px] font-bold uppercase tracking-tight text-foreground/40">Terminal de Ataque</span>
                        </div>
                        {status === "hacked" && (
                            <span className="text-[10px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded font-bold border border-green-500/20">HACKEADO</span>
                        )}
                    </div>
                    <InteractiveTerminal
                        welcomeMessage={
                            status === "deployed" || status === "hacked"
                                ? `\x1b[32m✔ Entorno listo.\x1b[0m\r\nContrato: ${contractAddress}\r\nBalance: ${setup.blockchain_config.initial_funds}`
                                : "Esperando inicio de laboratorio..."
                        }
                    />
                </div>
            </div>
        </div>
    );
}
