# Build stage
FROM cgr.dev/chainguard/node:latest-dev@sha256:b5d7ab5f329765af5b03cd061d8f8c07d01758f9f137742fe8b282fdb39eec2b AS build

USER root
COPY --from=docker.io/oven/bun:1@sha256:3aa040e5445efa09d75bb428a64ba50db13e2b3ac9b6b0c7f145615f62b2ee18 /usr/local/bin/bun /usr/local/bin/bun
USER node

WORKDIR /app

COPY --chown=node:node package.json bun.lock ./
RUN bun ci

COPY --chown=node:node . .
RUN bun run build

# Production stage
FROM cgr.dev/chainguard/nginx:latest@sha256:0116459d97c4e1556bd987c32075802d49d4b64b90e4f4f0acf9c438fe20953f

COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 8080
