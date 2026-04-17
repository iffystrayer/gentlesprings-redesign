# Stealth Backend Architecture - v1
Project: gentlesprings.care Redesign
Technology: FastAPI + PostgreSQL (via SQLAlchemy)
Security: Stealth Route + JWT Auth

---

## 1. API Endpoint Map (Internal)
The backend will expose a restricted API that is only accessible to the Admin Portal.

### Lead Capture (Public-Facing)
- `POST /api/v1/leads/capture`
    - **Function:** Receives the JSON payload from the Conversational Form.
    - **Action:** Validates data $\rightarrow$ Saves to DB $\rightarrow$ Triggers Admin Email Notification.

### Admin Management (Stealth-Facing)
- `GET /api/v1/admin/leads`
    - **Function:** Retrieves all leads with status filters.
- `PATCH /api/v1/admin/leads/{id}`
    - **Function:** Updates lead status (New $\rightarrow$ Contacted $\rightarrow$ Onboarded).
- `GET /api/v1/admin/analytics`
    - **Function:** Returns aggregated stats for the dashboard.

---

## 2. Database Schema (SQLAlchemy)

### Table: `leads`
- `id`: UUID (Primary Key)
- `created_at`: DateTime (Default: now)
- `care_type`: String (Senior / Pediatric / Other)
- `primary_need`: Text
- `contact_name`: String
- `contact_phone`: String
- `contact_email`: String
- `preferred_time`: String
- `status`: String (Default: 'New')
- `admin_notes`: Text
- `source`: String (Hero / CarePath / QR)

---

## 3. Stealth Security Layer
- **CORS Policy:** Only allow requests from the specific frontend domain.
- **Route Obfuscation:** The admin components are served via a separate FastAPI router that can be mounted on a secret path.
- **Rate Limiting:** Implement a strict rate limit on the `/capture` endpoint to prevent spam.
