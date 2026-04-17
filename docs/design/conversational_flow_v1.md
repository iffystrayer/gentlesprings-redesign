# Conversational Form Interaction Flow - v1
Project: gentlesprings.care Redesign
Backend: FastAPI + PostgreSQL
Goal: High-Conversion, Low-Anxiety Lead Capture

---

## 1. The Interface Logic
**Visual Style:** 
- A single "Deep Frost" Glassmorphic card in the center of the screen.
- Progress bar at the top (Thin teal line, animating from 0% $\rightarrow$ 100%).
- No "Submit" button until the very end. The form "advances" automatically when an option is selected.

---

## 2. The Conversation Steps

### Step 1: The Opening (Emotional Hook)
**Text:** "Welcome. We're here to help your family find the right support. To get started, who are we looking after today?"
**Inputs (Button-style chips):**
- [ ] An Older Adult
- [ ] A Child/Pediatric Need
- [ ] Other / Not Sure
**Animation:** Selection triggers a "Slide-Out" of the current text and "Slide-In" of the next question.

### Step 2: The Primary Need (Understanding)
**Text:** "Thank you. In a few words, what is the most important thing we should know about the care they need?"
**Inputs:**
- Large, clean text area with a "ghost" placeholder: *"e.g., 'My father needs help with mobility' or 'My son requires respiratory support'..."*
**Animation:** Text area expands smoothly as the user types.

### Step 3: The Contact (The Connection)
**Text:** "We'd love to have a real conversation with you to see how we can best help. Where is the best place to reach you?"
**Inputs:**
- Name (Input field)
- Phone Number (Input field with auto-formatting)
- Email (Optional)
**Animation:** Floating "Contact" icons appearing subtly next to the fields.

### Step 4: The Final Confirmation (The Hand-off)
**Text:** "Everything looks great. We'll review this and reach out personally. Is there a specific time of day that works best for a call?"
**Inputs:**
- [ ] Morning
- [ ] Afternoon
- [ ] Evening
**Final Action:** [Send Request] $\rightarrow$ Triggers a "Thank You" state with a heart animation.

---

## 3. Backend Payload (FastAPI Endpoint)
When the user clicks "Send Request," the frontend sends a POST request to `/api/v1/leads/capture` with the following JSON:

```json
{
  "care_type": "pediatric",
  "primary_need": "Respiratory support and overnight nursing",
  "contact": {
    "name": "Jane Doe",
    "phone": "+1-XXX-XXX-XXXX",
    "email": "jane@example.com"
  },
  "preferred_time": "afternoon",
  "metadata": {
    "source": "homepage_hero",
    "device": "mobile",
    "timestamp": "2026-04-17T12:52:00Z"
  }
}
```

---

## 4. CRM Trigger
1. **DB Entry:** FastAPI saves the lead to PostgreSQL with status `New`.
2. **Notification:** An asynchronous task (via FastAPI BackgroundTasks) sends a notification to the admin email.
3. **Admin View:** The lead appears instantly on the "New" column of the internal Kanban board.
