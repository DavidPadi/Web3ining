import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

const WHITELISTED_COMMANDS = ["cast", "forge", "ls", "echo", "pwd", "dir"];

export async function POST(req: NextRequest) {
    try {
        let { command } = await req.json();

        if (!command) {
            return NextResponse.json({ error: "Comando no proporcionado" }, { status: 400 });
        }

        const args = command.trim().split(/\s+/);
        const baseCommand = args[0];

        // 1. Validación de seguridad (Whitelist)
        if (!WHITELISTED_COMMANDS.includes(baseCommand)) {
            return NextResponse.json({
                status: "error",
                error: `Comando no permitido: ${baseCommand}. Solo se permiten: ${WHITELISTED_COMMANDS.join(", ")}`
            }, { status: 403 });
        }

        // 2. Compatibilidad Windows/Linux para 'ls'
        if (baseCommand === "ls" && process.platform === "win32") {
            command = command.replace(/^ls/, "dir");
        }

        // 3. Ejecutar el comando
        try {
            const { stdout, stderr } = await execAsync(command);
            return NextResponse.json({
                stdout: stdout || "",
                stderr: stderr || ""
            });
        } catch (execError: any) {
            // MOCK MODE FALLBACK: Si cast/forge fallan porque no existen, simulamos para la demo
            if ((baseCommand === "cast" || baseCommand === "forge") &&
                (execError.message.includes("no se reconoce") || execError.message.includes("not found"))) {

                return NextResponse.json({
                    stdout: `[MOCK MODE] Simulation of '${command}' success.\r\n(Nota: Foundry no está instalado localmente, simulando respuesta para la demo).`,
                    stderr: ""
                });
            }

            return NextResponse.json({
                stdout: execError.stdout || "",
                stderr: execError.stderr || execError.message,
                status: "failed"
            });
        }

    } catch (error: any) {
        return NextResponse.json({ error: error.message, status: "error" }, { status: 200 });
    }
}
