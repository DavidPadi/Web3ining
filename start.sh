#!/bin/bash

# Arrancar Anvil en segundo plano
echo "Iniciando Anvil (Blockchain Local)..."
anvil --host 0.0.0.0 --port 8545 > /var/log/anvil.log 2>&1 &

# Esperar a que Anvil esté listo
sleep 2

# Arrancar el Dashboard de Next.js
echo "Iniciando Dashboard Web3ining..."
cd dashboard
npm run dev
