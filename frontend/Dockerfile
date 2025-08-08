FROM node:22

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Tell Vite to listen on all network interfaces
CMD ["npm", "run", "dev", "--", "--host"]
