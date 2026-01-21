// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title CajeroDeCristal
 * @dev Un contrato extremadamente sencillo para demostrar fallos de control de acceso.
 */
contract CajeroDeCristal {
    mapping(address => uint256) public saldos;
    address public dueno;

    constructor() {
        dueno = msg.sender;
    }

    // Permite a los usuarios depositar ETH
    function depositar() public payable {
        saldos[msg.sender] += msg.value;
    }

    // --- EL BUG ---
    // Cualquier usuario puede llamar a esta función y llevarse todo el balance del contrato
    function retirarTodoElDineroDelBanco() public {
        uint256 total = address(this).balance;
        
        // Enviamos el balance al que llama a la función
        (bool exito, ) = msg.sender.call{value: total}("");
        require(exito, "La transferencia fallo");
    }

    function verBalanceTotal() public view returns (uint256) {
        return address(this).balance;
    }
}
