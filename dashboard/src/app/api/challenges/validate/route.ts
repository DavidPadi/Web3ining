import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
    try {
        const { challengeId, contractAddress } = await req.json();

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
        const validatePath = path.join(challengePath, "validate.js");

        if (!fs.existsSync(validatePath)) {
            return NextResponse.json({ error: "Script de validación no encontrado" }, { status: 500 });
        }

        // 2. Cargar y ejecutar el script de validación
        // Nota: En un entorno de producción, esto debería ejecutarse en un sandbox seguro (vm2, etc.)
        // Para este MVP, usamos el require dinámico (asumiendo que estamos en Node.js local)

        try {
            // Importar el script borrando la caché para asegurar que se ejecuta la versión actual
            delete require.cache[require.resolve(validatePath)];
            const { validate } = require(validatePath);

            const providerUrl = "http://127.0.0.1:8545";
            const result = await validate(providerUrl, contractAddress);

            return NextResponse.json(result);

        } catch (valError: any) {
            return NextResponse.json({
                status: "error",
                message: "Error ejecutando el script de validación",
                details: valError.message
            }, { status: 500 });
        }

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
