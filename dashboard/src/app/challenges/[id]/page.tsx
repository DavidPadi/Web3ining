import fs from "fs";
import path from "path";
import { notFound } from "next/navigation";
import {
    ArrowLeft,
    ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import ChallengeInterface from "@/components/ChallengeInterface";

async function getChallengeData(id: string) {
    const challengesDir = path.join(process.cwd(), "..", "challenges");
    const folders = fs.readdirSync(challengesDir);

    const challengeFolder = folders.find(f => {
        const setupPath = path.join(challengesDir, f, "setup.json");
        if (fs.existsSync(setupPath)) {
            const data = JSON.parse(fs.readFileSync(setupPath, "utf-8"));
            return data.id === id;
        }
        return false;
    });

    if (!challengeFolder) return null;

    const challengePath = path.join(challengesDir, challengeFolder);
    const setup = JSON.parse(fs.readFileSync(path.join(challengePath, "setup.json"), "utf-8"));

    const contractFilename = setup.blockchain_config.contract_to_deploy;
    const contractCode = fs.readFileSync(path.join(challengePath, contractFilename), "utf-8");

    return { setup, contractCode };
}

export default async function ChallengeWorkspace({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const data = await getChallengeData(id);

    if (!data) notFound();

    const { setup, contractCode } = data;

    return (
        <div className="flex flex-col h-[calc(100vh-64px)]">
            {/* Workspace Header */}
            <header className="border-b border-white/5 bg-black/40 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/challenges" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <ArrowLeft className="w-5 h-5 text-foreground/40" />
                    </Link>
                    <div className="space-y-0.5">
                        <h1 className="text-lg font-bold flex items-center gap-2">
                            {setup.title}
                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60 px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20">
                                {setup.difficulty}
                            </span>
                        </h1>
                        <p className="text-xs text-foreground/40">{setup.category}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/5 border border-green-500/10 text-[10px] font-bold text-green-400 uppercase tracking-tighter">
                    <ShieldCheck className="w-3 h-3" /> Entorno Seguro
                </div>
            </header>

            {/* Workspace Body */}
            <ChallengeInterface
                challengeId={id}
                setup={setup}
                contractCode={contractCode}
            />
        </div>
    );
}
