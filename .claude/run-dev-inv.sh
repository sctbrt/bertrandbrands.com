#!/bin/bash
export PATH="/Users/scottbertrand/.nvm/versions/node/v24.13.0/bin:$PATH"
export POSTGRES_PRISMA_URL="postgresql://postgres:postgres@localhost:5433/ncp_dev"
export POSTGRES_URL_NON_POOLING="postgresql://postgres:postgres@localhost:5433/ncp_dev"
export AUTH_SECRET="dev-preview-secret-not-for-prod"
cd /Users/scottbertrand/Sites/ncp-inventory
exec npx next dev -p 3334
