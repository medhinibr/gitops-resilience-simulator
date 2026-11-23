# GitOps Resilience Simulator: Cloud & DevOps Portfolio

An interactive portfolio that doubles as a DevOps practice project. It is containerized with a multi-stage Docker build, deployed through a GitHub Actions pipeline, and includes a Chaos Monkey simulator that visualizes how Kubernetes recovers from a crashed pod.

**Live site:** [medhini-portfolio.vercel.app](https://medhini-portfolio.vercel.app/)

[![CI/CD Pipeline](https://github.com/medhinibr/gitops-resilience-simulator/actions/workflows/main.yml/badge.svg)](https://github.com/medhinibr/gitops-resilience-simulator/actions/workflows/main.yml)

<!-- Add a screenshot: ![Portfolio screenshot](docs/screenshot.png) -->

## What it does

| Feature | Description |
|---|---|
| **Env Switcher (PROD / DEV)** | A toggle that switches the site between a normal view and a developer view that shows component boundaries. |
| **System Debug Monitor** | A live console that logs events such as scrolling, hovering and connection triggers. |
| **Chaos Monkey Simulator** | Randomly "crashes" a section of the page, shows a pod-crashed state (Exit 137), then plays a self-healing sequence modelled on a Kubernetes ReplicaSet (pull, liveness check, restore). This is a browser simulation, not a real cluster. |
| **Raw Payloads** | `[Show Payload]` buttons that display the underlying JSON data behind a section. |

## Pipeline

```mermaid
flowchart LR
    A[Git push] --> B[GitHub Actions]
    B --> C[npm audit]
    C --> D[Production build]
    D --> E[Validate Docker build]
    E --> F[Deploy to Vercel CDN]
```

Every push triggers the workflow, which audits dependencies, builds the site, validates the Docker build, and deploys the static output to Vercel.

> **Note:** This is Git-triggered CI/CD. Full GitOps (a controller such as ArgoCD or Flux reconciling a cluster against Git) is a planned next step.

## Docker

The `Dockerfile` uses a multi-stage build:

- **Build stage:** `node:22-alpine` compiles the static assets.
- **Runtime stage:** `nginx:alpine` serves the built files only, with no Node and no source code, giving a final image of roughly 22 MB.
- **OS patching:** `apk update && apk upgrade --no-cache` is run during the build to pick up fixes for base-image vulnerabilities.

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
# open http://localhost:8080
```

## Tech stack

| Area | Technology |
|---|---|
| Frontend | React 19, Vite, Node.js |
| Styling and motion | Tailwind CSS v4, Framer Motion, Lenis (smooth scroll) |
| Data and visuals | GitHub API (contribution data), SVG charts |
| Contact | FormSubmit API |
| Containers | Docker (multi-stage), nginx |
| CI/CD and hosting | GitHub Actions, Vercel |

## Getting started

```bash
git clone https://github.com/medhinibr/gitops-resilience-simulator.git
cd gitops-resilience-simulator
npm install

npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Project structure

```
.
├── .github/workflows/        # CI/CD pipeline
├── public/                   # static assets and metadata
├── src/
│   ├── App.jsx               # main app, layout and state
│   └── EnvironmentSwitcher.jsx   # DEV mode overlay, debug monitor, Chaos Monkey
├── Dockerfile                # multi-stage build
├── vite.config.js
└── package.json
```

## What I learned

- Building a Git-triggered pipeline: audit, build, validate, deploy.
- Shrinking a container with a multi-stage build and a minimal runtime image.
- How Kubernetes self-healing works (ReplicaSets, liveness probes, Exit 137), by modelling it as a visual simulation.

## Limitations and next steps

- [ ] Add automated tests (unit tests and Lighthouse checks) to the pipeline
- [ ] Pin image versions and scan the image with Trivy
- [ ] Switch to `npm ci` for fully reproducible installs
- [ ] Run the app on a real Kubernetes cluster and test it with a chaos tool
- [ ] Try real GitOps with ArgoCD

## Author

**B R Medhini** · [LinkedIn](https://www.linkedin.com/in/br-medhini/) · [GitHub](https://github.com/medhinibr)

## License

MIT
