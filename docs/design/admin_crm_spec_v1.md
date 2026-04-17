# Admin & CRM Backend Specification - v1
Project: gentlesprings.care Redesign
Security Profile: Stealth Backend (No public indicators)

---

## 1. Access & Security (Stealth Mode)
To ensure the backend remains invisible to the public:
- **No Public Link:** The admin portal will NOT be linked in the footer, menu, or any public-facing page.
- **Obscured Route:** The admin panel will reside on a non-standard, obfuscated URI (e.g., `/gs-internal-portal-x92` instead of `/admin` or `/wp-admin`).
- **Authentication:** Strict JWT or Session-based authentication. 
- **Robot Exclusion:** The admin route will be explicitly blocked in `robots.txt` to prevent search engine indexing.

---

## 2. Lead Capture Flow (The "Conversation")
The conversational frontend form will send a JSON payload to a secure API endpoint.

**Data Schema (Lead Object):**
- `lead_id`: UUID (Primary Key)
- `timestamp`: DateTime (ISO 8601)
- `care_type`: Enum [Senior, Pediatric, Other]
- `primary_contact_name`: String
- `primary_contact_email`: String
- `primary_contact_phone`: String
- `notes`: Text (The "What we should know" field)
- `status`: Enum [New, Contacted, Onboarded] (Default: 'New')
- `assigned_to`: String (Internal staff member)
- `source_page`: String (To track which page converted the lead)

---

## 3. Internal CRM Logic (The Pipeline)
The admin portal will feature a simplified Kanban-style view for the business owner.

**Pipeline Stages:**
1. **NEW:** Lead has just submitted the form. Trigger: Email notification to admin.
2. **CONTACTED:** Admin has reached out to the family. Lead is now in "Dialogue" phase.
3. **ONBOARDED:** Care plan is agreed upon, and service has commenced. (Note: This is a business-stage marker, not a clinical record).

**Admin Actions:**
- **Update Status:** Single-click transition between pipeline stages.
- **Log Interaction:** Small text-box to append notes to a lead (e.g., "Called on 4/18, waiting for insurance info").
- **Export:** Simple CSV export for lead lists.

---

## 4. Analytics Dashboard (Simple & Clean)
No heavyweight tracking. A single internal page with three key widgets:

**Widget A: Traffic Volume**
- Simple line chart showing total visits per day/week.
- Metric: Total Unique Page Views.

**Widget B: Conversion Rate**
- A percentage gauge: `(Total Form Submissions / Total Visitors) * 100`.
- Trend indicator (Up/Down) vs. last 30 days.

**Widget C: Lead Distribution**
- Pie chart showing the split between Senior Care vs. Pediatric Care requests.

---

## 5. Proposed Tech Stack for Backend
Given the requirement for a stealth admin and a simple CRM:

**Recommendation: Tailwind CSS + Next.js (Serverless)**
- **Database:** Supabase or PostgreSQL (Secure, scalable, easy lead storage).
- **Auth:** NextAuth.js (Secure, handles the internal-only access).
- **Analytics:** Simple server-side hit counter (to avoid heavy 3rd party scripts that slow down SEO).
