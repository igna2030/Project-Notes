#!/bin/bash

# --- Color Configuration ---
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' 

echo -e "${BLUE}Starting Ensolvers Project (NestJS + Angular)...${NC}"

# 1. Docker Environment Verification
if ! command -v docker &> /dev/null; then
    echo -e "${YELLOW}Error: Docker is not installed.${NC}"
    exit 1
fi

if ! docker info &> /dev/null; then
    echo -e "${YELLOW}Error: Docker is not running.${NC}"
    exit 1
fi

# 2. Build and Startup
echo -e "${BLUE}Building images and starting services...${NC}"
docker-compose up -d --build

# 3. Database Security Pause
# Waiting for PostgreSQL to be ready for connections
echo -e "${BLUE}Waiting for database stability...${NC}"
sleep 25

# 4. Database Schema Synchronization
# This creates the Many-to-Many tables and relationships in PostgreSQL
echo -e "${BLUE}Syncing TypeORM schema...${NC}"
docker-compose exec -T backend npx typeorm-ts-node-commonjs schema:sync -d ./src/data-source.ts || {
    echo -e "${YELLOW}Warning: Synchronization failed. Check backend logs.${NC}"
}

# 5. Access Information
echo -e "${GREEN}Application is ready!${NC}"
echo "-------------------------------------------------------"
echo -e "Frontend (Angular):   ${BLUE}http://localhost:4200${NC}"
echo -e "Notes API:           ${BLUE}http://localhost:3000/notes${NC}"
echo -e "Categories API:      ${BLUE}http://localhost:3000/categories${NC}"
echo "-------------------------------------------------------"
echo "Monitoring commands:"
echo " - View logs: docker-compose logs -f"
echo " - Stop app:  docker-compose down"