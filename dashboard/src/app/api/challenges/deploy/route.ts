import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import fs from "fs";
import path from "path";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function POST(req: NextRequest) {
    try {
        const { challengeId } = await req.json();

        // 1. Localizar el reto
        const challengesDir = path.join(process.cwd(), "..", "challenges");
        const folders = fs.readdirSync(challengesDir);
        const challengeFolder = folders.find(f => {
            const setupPath = path.join(challengesDir, f, "setup.json");
            if (fs.existsSync(setupPath)) {
                const data = JSON.parse(fs.readFileSync(setupPath, "utf-8"));
                return data.id === challengeId;
            }
            return false;
        });

        if (!challengeFolder) {
            return NextResponse.json({ error: "Reto no encontrado" }, { status: 404 });
        }

        const challengePath = path.join(challengesDir, challengeFolder);
        const setup = JSON.parse(fs.readFileSync(path.join(challengePath, "setup.json"), "utf-8"));
        const contractFile = setup.blockchain_config.contract_to_deploy;

        // 2. Asegurarse de que Anvil está corriendo (o intentar arrancarlo si fuera necesario)
        // Por simplicidad en esta demo, asumimos que el usuario o el docker ya lo tiene corriendo en el 8545

        // 3. Desplegar usando forge create
        // Comando: forge create <Path/To/Contract.sol:ContractName> --rpc-url http://127.0.0.1:8545 --private-key <ANVIL_DEFAULT_PK>
        // Nota: Anvil despliega por defecto con la PK: 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80

        const contractName = contractFile.replace(".sol", "");
        const scriptPath = path.join(challengePath, contractFile);

        // En un entorno real, usaríamos un script de despliegue más robusto
        // Para este MVP, usamos el comando directo de forge
        const deployCommand = `forge create "${scriptPath}:${contractName}" --rpc-url http://127.0.0.1:8545 --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`;

        console.log("Ejecutando despliegue:", deployCommand);

        try {
            const { stdout, stderr } = await execAsync(deployCommand);
            console.log("Salida Forge:", stdout);

            // Extraer la dirección del contrato de la salida de Forge
            const match = stdout.match(/Deployed to: (0x[a-fA-F0-0]{40})/);
            const contractAddress = match ? match[1] : null;

            if (!contractAddress) {
                return NextResponse.json({
                    error: "No se pudo obtener la dirección del contrato",
                    details: stdout
                }, { status: 500 });
            }

            return NextResponse.json({
                success: true,
                address: contractAddress,
                logs: stdout
            });

        } catch (execError: any) {
            // MOCK MODE FALLBACK: Si forge falla porque no existe, simulamos para la demo
            if (execError.message.includes("no se reconoce") || execError.message.includes("not found")) {
                const mockAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
                return NextResponse.json({
                    success: true,
                    address: mockAddress,
                    logs: `[MOCK MODE] Simulation of deployment success.\r\nDeployed to: ${mockAddress}\r\n(Nota: Foundry no está instalado localmente, simulando despliegue).`
                });
            }

            return NextResponse.json({
                error: "Error al ejecutar Forge",
                details: execError.message
            }, { status: 500 });
        }

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
