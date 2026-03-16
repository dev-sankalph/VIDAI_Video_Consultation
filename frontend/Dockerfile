# 1. Use a specific, stable version of Node (Alpine is smaller and faster)
FROM node:20-alpine

# 2. Set the working directory (standard practice is /app)
WORKDIR /app

# 3. Copy package files first (this makes builds faster by caching dependencies)
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy the rest of your frontend code
COPY . .

# 6. Expose the port
EXPOSE 3000

# 7. Start the app
CMD ["npm", "start"]