# Gentle Springs Redesign - Deployment & Staging Guide

## 1. Local Staging (Docker)
Instead of manual environment setups, use Docker to run the project.

### Backend Configuration
- Image: Python 3.11-slim
- Port: 12842
- Command: `uvicorn main:app --host 0.0.0.0 --port 12842`

### Frontend Configuration
- Image: Node 20-alpine
- Port: 12843

### Running via Docker Compose
Create a `docker-compose.yml` in the root directory to orchestrate both services.
(Refer to the Docker setup provided by Hermes Agent).

---

## 2. Production Hosting Options

### Option A: Hetzner Cloud (VPS)
- **Cost:** ~$4-6/mo
- **OS:** Ubuntu 22.04/24.04
- **Deployment:** Docker Compose.

### Option B: Raspberry Pi (Self-Hosted)
- **Cost:** $0/mo
- **Connectivity:** Cloudflare Tunnel (cloudflared)
- **Benefit:** Bypasses CGNAT and router port forwarding.

---

## 3. Port Strategy (Non-Standard)
- Backend: 12842
- Frontend: 12843
