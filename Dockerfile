# Utilizar una imagen base de Node.js
FROM node:20-slim

# Instalar dependencias necesarias para Foundry
RUN apt-get update && apt-get install -y \
    curl \
    git \
    && rm -rf /var/lib/apt/lists/*

# Instalar Foundry (Anvil, Forge, etc.)
RUN curl -L https://foundry.paradigm.xyz | bash
ENV PATH="${PATH}:/root/.foundry/bin"
RUN /root/.foundry/bin/foundryup

WORKDIR /app

# Copiar archivos del dashboard
COPY dashboard/package*.json ./dashboard/
RUN cd dashboard && npm install

# Copiar el resto del código
COPY . .

# Dar permisos al script de inicio
RUN chmod +x start.sh

# Exponer el puerto del Dashboard (3000) y de Anvil (8545)
EXPOSE 3000
EXPOSE 8545

# Comando para arrancar el entorno completo
CMD ["./start.sh"]
