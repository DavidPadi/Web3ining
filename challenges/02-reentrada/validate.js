const { ethers } = require("ethers");

/**
 * Función de validación para el reto de Reentrada.
 * @param {string} providerUrl URL del nodo RPC (Anvil).
 * @param {string} contractAddress Dirección del contrato desplegado.
 * @returns {Promise<{status: string, message: string}>}
 */
async function validate(providerUrl, contractAddress) {
    const provider = new ethers.JsonRpcProvider(providerUrl);

    try {
        const balance = await provider.getBalance(contractAddress);
        const ethBalance = ethers.formatEther(balance);

        if (parseFloat(ethBalance) === 0) {
            return {
                status: "success",
                message: "¡Excelente! Has vaciado la bóveda usando un ataque de reentrada."
            };
        } else {
            return {
                status: "failed",
                message: `La bóveda aún tiene ${ethBalance} ETH. Sigue intentándolo.`
            };
        }
    } catch (error) {
        console.error("Error en validación:", error);
        return {
            status: "error",
            message: "No se pudo conectar con el nodo de blockchain para validar."
        };
    }
}

module.exports = { validate };
