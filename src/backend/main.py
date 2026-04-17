from fastapi import FastAPI, HTTPException, Depends, BackgroundTasks
from pydantic import BaseModel, EmailStr
from typing import Optional, List
from uuid import UUID, uuid4
from datetime import datetime
import uvicorn

# --- Models ---

class ContactInfo(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None

class LeadPayload(BaseModel):
    care_type: str
    primary_need: str
    contact: ContactInfo
    preferred_time: str
    metadata: dict

class LeadResponse(BaseModel):
    id: UUID
    status: str
    message: str

# --- Mock Database (Replace with PostgreSQL in Production) ---
db_leads = {}

app = FastAPI(title="Gentle Springs Stealth API")

# --- Utilities ---

async def send_admin_notification(lead_id: UUID):
    # This would integrate with SendGrid or Mailgun
    print(f"NOTIFICATION: New lead received! ID: {lead_id}")

# --- Public Endpoints ---

@app.post("/api/v1/leads/capture", response_model=LeadResponse)
async def capture_lead(payload: LeadPayload, background_tasks: BackgroundTasks):
    # Generate a unique ID for the lead
    lead_id = uuid4()
    
    # Store in DB (Simulated)
    db_leads[lead_id] = {
        "id": lead_id,
        "data": payload,
        "status": "New",
        "created_at": datetime.now(),
        "notes": ""
    }
    
    # Trigger background notification
    background_tasks.add_task(send_admin_notification, lead_id)
    
    return {
        "id": lead_id,
        "status": "New",
        "message": "Your request has been received with care."
    }

# --- Stealth Admin Endpoints ---
# In production, these would be protected by a JWT dependency: Depends(get_current_admin)

@app.get("/api/v1/admin/leads")
async def get_all_leads():
    return list(db_leads.values())

@app.patch("/api/v1/admin/leads/{lead_id}")
async def update_lead_status(lead_id: UUID, status: str):
    if lead_id not in db_leads:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    db_leads[lead_id]["status"] = status
    return {"message": f"Status updated to {status}"}

@app.get("/api/v1/admin/analytics")
async def get_analytics():
    total = len(db_leads)
    types = {}
    for lead in db_leads.values():
        t = lead["data"].care_type
        types[t] = types.get(t, 0) + 1
        
    return {
        "total_leads": total,
        "distribution": types,
        "conversion_rate": "Computed on frontend"
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
