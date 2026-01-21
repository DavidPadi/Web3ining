const { ethers } = require("ethers");

/**
 * Validador para el reto 01: El Cajero de Cristal
 * Comprueba si el balance del contrato ha llegado a cero.
 */
async function validate(providerUrl, contractAddress) {
    const provider = new ethers.JsonRpcProvider(providerUrl);

    try {
        const balance = await provider.getBalance(contractAddress);
        const ethBalance = ethers.formatEther(balance);

        if (parseFloat(ethBalance) === 0) {
            return {
                status: "success",
                message: "¡Excelente! El contrato ha sido vaciado correctamente."
            };
        } else {
            return {
                status: "failed",
                message: `El contrato aun contiene ${ethBalance} ETH.`
            };
        }
    } catch (error) {
        return {
            status: "error",
            message: "No se pudo conectar con el nodo de blockchain local."
        };
    }
}

module.exports = { validate };
