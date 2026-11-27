# GitOps Resilience Simulator

[![CI](https://github.com/medhinibr/gitops-resilience-simulator/actions/workflows/main.yml/badge.svg)](https://github.com/medhinibr/gitops-resilience-simulator/actions/workflows/main.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Live site: [medhini-portfolio.vercel.app](https://medhini-portfolio.vercel.app/)**

My portfolio, built as a working demonstration of cloud and DevOps concepts. Visitors can open a DevOps-style terminal, switch the site between PROD and DEV, and run a Chaos Monkey that "crashes" a pod and watches it self-heal, the way a Kubernetes ReplicaSet would. The app itself ships through a multi-stage Docker build and a GitHub Actions pipeline.

---

## Try It

| Feature | How to use it |
|---|---|
| DevOps terminal | Type `help` to list commands: `about`, `skills`, `projects`, `contact`, `pipeline`, `clear` |
| Environment switcher | Use the floating toggle at the bottom right to switch between PROD and DEV |
| System debug monitor | Switch to DEV; a live log console appears at the bottom left |
| Chaos Monkey | Press "Launch Chaos Monkey" and watch the state change from stable to crashed to healing and back |
| Skills topology | Explore the VPC-style network graph of skills with animated data packets |

---

## Features

- **DevOps terminal shell:** an in-browser command line that parses input and returns portfolio data and a simulated CI/CD pipeline run.
- **Environment switcher:** toggles PROD and DEV modes, which changes the interface and reveals developer-only widgets.
- **System debug monitor:** a floating terminal that logs interaction events in real time and auto-scrolls to the latest entry.
- **Chaos Monkey simulator:** a three-state lifecycle (stable, crashed, healing) that mimics pod failure with Exit 137 and a self-healing sequence.
- **VPC skills topology:** an SVG graph of skills drawn as network nodes, with animated packets and a typewriter-style provisioning log.
- **GitHub activity:** a live contribution calendar powered by `react-github-calendar`.
- **Contact form:** serverless submission through FormSubmit, with no custom backend.
- **Polish:** momentum scrolling with Lenis and animation with Framer Motion.

The simulations run entirely in the browser. The terminal output, resource meters and Chaos Monkey are designed to demonstrate the concepts, they are not connected to real infrastructure, and the CPU and memory figures are simulated values.

---

## Architecture

```mermaid
flowchart LR
    U[Visitor browser] --> S[React 19 SPA<br/>built with Vite]
    S --> T[DevOps terminal]
    S --> V[VPC skills topology]
    S --> E[EnvironmentSwitcher<br/>PROD and DEV, debug monitor,<br/>Chaos Monkey]
    S -->|contribution data| G[GitHub contributions]
    S -->|POST| F[FormSubmit]
```

### Chaos Monkey state machine

```mermaid
stateDiagram-v2
    [*] --> stable
    stable --> crashed: Launch Chaos Monkey
    crashed --> healing: pod failure detected
    healing --> stable: image pulled, probes pass
```

---

## CI and Containerization

### GitHub Actions

`.github/workflows/main.yml` runs on every push and pull request to `main`:

| Step | Purpose |
|---|---|
| Checkout (`actions/checkout@v4`) | Clone the repository |
| Set up Node.js 20 with npm cache | Reproducible runtime and faster installs |
| `npm install` | Resolve dependencies |
| `npm run build` | Compile the React and Vite production bundle |
| `docker build -t portfolio-client:latest .` | Prove the multi-stage Dockerfile builds cleanly |

The live site is hosted on Vercel. This workflow validates the build and the container image; it does not deploy.

### Docker

The `Dockerfile` uses two stages:

1. **Builder (`node:22-alpine`):** upgrades OS packages, installs dependencies and runs `npm run build` to produce static files in `dist/`.
2. **Runtime (`nginx:alpine`):** upgrades OS packages, copies only `dist/` into the Nginx web root, exposes port 80 and runs Nginx in the foreground.

The Node toolchain never reaches the final image, which keeps it small and reduces the attack surface. A `.dockerignore` keeps `node_modules`, `dist`, `.git` and docs out of the build context.

---

## Tech Stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Build tool | Vite with `@vitejs/plugin-react` |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) with custom theme tokens |
| Motion and scrolling | Framer Motion, Lenis |
| Integrations | react-github-calendar, FormSubmit |
| Code quality | ESLint (flat config) |
| Containers | Docker, Nginx (Alpine) |
| CI | GitHub Actions |
| Hosting | Vercel |

---

## Run Locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/medhinibr/gitops-resilience-simulator.git
cd gitops-resilience-simulator
npm install

npm run dev       # development server with hot reload
npm run lint      # ESLint
npm run build     # production build into dist/
npm run preview   # preview the production build
```

### Run in Docker

```bash
docker build -t portfolio-client .
docker run --rm -p 8080:80 portfolio-client
```

Then open http://localhost:8080.

---

## Project Structure

```
.
├── .github/workflows/main.yml   CI workflow
├── public/                      Static assets (photo, favicon)
├── src/
│   ├── App.jsx                  Layout, sections, terminal, topology, contact form
│   ├── EnvironmentSwitcher.jsx  PROD and DEV toggle, debug monitor, Chaos Monkey
│   ├── main.jsx                 React entry point
│   └── index.css                Tailwind theme tokens and custom utilities
├── Dockerfile                   Multi-stage build (Node to Nginx)
├── index.html                   HTML shell, fonts and meta tags
├── vite.config.js
└── eslint.config.js
```

---

## Design Decisions

| Decision | Reason |
|---|---|
| Multi-stage Docker build ending in Nginx | The runtime image contains only static files and a web server, with no Node toolchain |
| Build and Docker check on every push and pull request | Broken builds or Dockerfiles are caught before they reach `main` |
| Client-side simulations | No backend to run or pay for, and the demo works anywhere the page loads |
| FormSubmit for the contact form | Messages are delivered without maintaining a server |
| Single-page app with section-level state | Simple deployment as static files on a CDN |

## Known Limitations

- The CI workflow does not run `npm run lint`, and there are no automated tests yet.
- CI uses Node 20 while the Docker build uses Node 22, so the two environments differ slightly.
- Most interface logic and portfolio content live in `src/App.jsx`, which could be split into smaller components and a separate data file.

---

## License

Released under the MIT License. See [LICENSE](LICENSE).
