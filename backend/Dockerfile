
FROM node:22-bookworm-slim

# Install Python and pip for Telugu text-to-speech
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 python3-pip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Install backend Node dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Install Python TTS dependency
COPY requirements.txt ./
RUN pip3 install --no-cache-dir --break-system-packages -r requirements.txt

# Copy backend source and data
COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
