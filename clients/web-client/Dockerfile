# Use Node 20 LTS
FROM node:20-bullseye

WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install all dependencies (dev + prod)
RUN npm install

# Copy the rest of the source code
COPY . .

# Build the app
RUN npm run build

# Install a static server
RUN npm install -g serve

EXPOSE 5006
CMD ["serve", "-s", "dist", "-l", "5006"]
