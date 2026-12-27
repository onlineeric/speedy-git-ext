# Tools only. The extension and the demo repositories are prepared when a container
# starts, so a change to the extension never needs a new image.
#
# Every download comes from a host on Claude's default cloud allowlist: Docker Hub,
# the Ubuntu archive, the npm registry and storage.googleapis.com.

ARG BASE_IMAGE=ubuntu:24.04

FROM ${BASE_IMAGE} AS base
ARG NODE_VERSION=24.24.0
ARG NPM_VERSION=11.21.3
ARG NPM_REGISTRY=https://registry.npmjs.org
ENV DEBIAN_FRONTEND=noninteractive LANG=C.UTF-8 \
    NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      ca-certificates curl fontconfig fonts-dejavu-core fonts-inter git \
      openssh-client procps ripgrep tini unzip xz-utils \
      libgssapi-krb5-2 libsecret-1-0 libx11-6 libxkbfile1 \
 && rm -rf /var/lib/apt/lists/*
# Trust the certificate authority of a proxy, when the builder is behind one.
RUN --mount=type=secret,id=proxy_ca \
    if [ -s /run/secrets/proxy_ca ]; then \
      cp /run/secrets/proxy_ca /usr/local/share/ca-certificates/proxy.crt \
      && cat /run/secrets/proxy_ca >> /etc/ssl/certs/ca-certificates.crt; \
    fi
RUN mkdir -p /opt/node/lib/node_modules/npm \
 && curl -fsSL "${NPM_REGISTRY}/node-linux-x64/-/node-linux-x64-${NODE_VERSION}.tgz" \
      | tar xz -C /opt/node --strip-components=1 \
 && curl -fsSL "${NPM_REGISTRY}/npm/-/npm-${NPM_VERSION}.tgz" \
      | tar xz -C /opt/node/lib/node_modules/npm --strip-components=1 \
 && chmod +x /opt/node/bin/node \
 && ln -s ../lib/node_modules/npm/bin/npm-cli.js /opt/node/bin/npm \
 && ln -s ../lib/node_modules/npm/bin/npx-cli.js /opt/node/bin/npx \
 && chmod +x /opt/node/lib/node_modules/npm/bin/*.js
ENV PATH=/opt/node/bin:$PATH

# --- code-server: compiled here so the compilers stay out of the final image ---
FROM base AS code-server
ARG CODE_SERVER_VERSION=4.151.0
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      build-essential python3 pkg-config libkrb5-dev libsecret-1-dev libx11-dev libxkbfile-dev \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /opt/code-server
COPY tools/demo-env-screenshots/container/install-code-server.sh /tmp/
RUN bash /tmp/install-code-server.sh "${CODE_SERVER_VERSION}"

# --- final image ---
FROM base
ARG CHROME_VERSION=159.0.8154.112
ARG PLAYWRIGHT_VERSION=1.66.1
ARG PNPM_VERSION=10.28.2
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      libasound2t64 libatk-bridge2.0-0t64 libatk1.0-0t64 libcairo2 libcups2t64 libdbus-1-3 \
      libdrm2 libgbm1 libglib2.0-0t64 libnspr4 libnss3 libpango-1.0-0 libxcomposite1 \
      libxdamage1 libxfixes3 libxkbcommon0 libxrandr2 \
 && rm -rf /var/lib/apt/lists/*
ENV CHROME_PATH=/opt/chrome-linux64/chrome
# Skipped when a custom BASE_IMAGE already provides Chrome.
RUN [ -x "$CHROME_PATH" ] || { \
      curl -fsSL -o /tmp/chrome.zip \
        "https://storage.googleapis.com/chrome-for-testing-public/${CHROME_VERSION}/linux64/chrome-linux64.zip" \
      && unzip -q /tmp/chrome.zip -d /opt \
      && rm /tmp/chrome.zip; \
    }
RUN npm install --global "pnpm@${PNPM_VERSION}" \
 && npm install --prefix /opt/tools "playwright-core@${PLAYWRIGHT_VERSION}" \
 && npm cache clean --force
COPY --from=code-server /opt/code-server /opt/code-server
COPY tools/demo-env-screenshots/container/fonts.conf /etc/fonts/local.conf

# Warm pnpm store: with an unchanged lockfile a container builds the extension offline.
ENV npm_config_store_dir=/opt/pnpm-store npm_config_manage_package_manager_versions=false
COPY .npmrc pnpm-lock.yaml /tmp/deps/
COPY webview-ui/pnpm-lock.yaml /tmp/deps/webview-ui/
RUN cd /tmp/deps && pnpm fetch && cd webview-ui && pnpm fetch && rm -rf /tmp/deps

ENV TOOLS_DIR=/opt/tools
EXPOSE 8080
ENTRYPOINT ["tini", "--"]
CMD ["bash", "/repo/tools/demo-env-screenshots/container/boot.sh"]
