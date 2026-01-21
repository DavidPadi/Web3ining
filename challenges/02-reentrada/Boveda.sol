// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title BovedaVulnerable
 * @dev Este contrato tiene un fallo de Reentrada (Reentrancy).
 */
contract BovedaVulnerable {
    mapping(address => uint256) public saldos;

    function depositar() public payable {
        saldos[msg.sender] += msg.value;
    }

    function retirar() public {
        uint256 saldo = saldos[msg.sender];
        require(saldo > 0, "No tienes saldo");

        // --- EL BUG DE REENTRADA ---
        // Se envia el dinero ANTES de actualizar el saldo.
        // Un atacante puede volver a llamar a 'retirar' desde su funcion 'receive'
        (bool exito, ) = msg.sender.call{value: saldo}("");
        require(exito, "Fallo al enviar ETH");

        saldos[msg.sender] = 0;
    }

    function verBalance() public view returns (uint256) {
        return address(this).balance;
    }
}
