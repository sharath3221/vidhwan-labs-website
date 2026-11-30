# API Documentation — Vidhwan Techno Solution & Vidhwan Labs

## 1. Overview
All backend endpoints are built using **Next.js Route Handlers** with full **Supabase PostgreSQL** integration, server-side Zod validation, sliding-window rate limiting, and honeypot spam protection.

---

## 2. Public API Endpoints

### 2.1 Contact Enquiry Submission
- **Endpoint:** `POST /api/enquiry`
- **Rate Limit:** 5 requests per minute per IP address
- **Access:** Public (no authentication required)
- **Headers:** `Content-Type: application/json`

#### Request Payload:
```json
{
  "fullName": "Dr. Ramesh Kumar",
  "email": "ramesh@institution.edu",
  "phone": "+91 98765 43210",
  "organization": "National Institute of Technology",
  "enquiryType": "AI Solutions",
  "message": "We would like to explore piloting the Placement Preparation track for our third-year students.",
  "botField": ""
}
```

| Field | Type | Required | Constraints |
|---|---|---|---|
| `fullName` | string | Yes | Min 2, max 100 characters |
| `email` | string | Yes | Valid email format |
| `phone` | string | No | Optional, 7–25 characters valid phone regex |
| `organization`| string | No | Optional, max 120 characters |
| `enquiryType` | string | Yes | Enum: `AI Solutions`, `Student Training`, `HR Consulting`, `Partnership`, `Other` |
| `message` | string | Yes | Min 10, max 2000 characters |
| `botField` | string | No | Honeypot field; must be empty |

#### Success Response (`HTTP 200`):
```json
{
  "success": true,
  "message": "Thank you for contacting Vidhwan Labs. Your enquiry has been received and our advisory team will respond within 1-2 business days."
}
```

#### Error Response (`HTTP 400` / `HTTP 429`):
```json
{
  "success": false,
  "error": "Validation failed. Please review the highlighted fields.",
  "details": { ... }
}
```

---

### 2.2 Vidhwan AI Chatbot Assistant (RAG Interaction)
- **Endpoint:** `POST /api/chat`
- **Rate Limit:** 20 requests per minute per visitor
- **Access:** Public (anonymous or authenticated)
- **Headers:** `Content-Type: application/json`

#### Request Payload:
```json
{
  "message": "What AI solutions does Vidhwan Labs build?",
  "visitorId": "v_abc123xyz",
  "conversationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
}
```

#### Success Response (`HTTP 200`):
```json
{
  "success": true,
  "reply": "Vidhwan Labs focuses on building intelligent applications across five focus areas: AI for Student Development, Intelligent Learning Platforms, AI-Powered Career Preparation, AI-Based Skill Assessment, and AI Application Development. Its featured product in active development is the Multi-Purpose AI Coaching Platform...",
  "conversationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
  "sources": ["Website Blueprint (Page 8)", "Products"],
  "suggestedQuestions": [
    "What does Vidhwan Techno Solution do?",
    "Tell me about Vidhwan Labs.",
    "What training programmes do you offer?",
    "Tell me about your HR consulting services."
  ]
}
```

---

### 2.3 Chatbot Lead Capture (Consent-Driven)
- **Endpoint:** `POST /api/chat/lead`
- **Access:** Public
- **Headers:** `Content-Type: application/json`

#### Request Payload:
```json
{
  "fullName": "Ananya Iyer",
  "email": "ananya@example.com",
  "phone": "+91 98888 77777",
  "interestCategory": "Student Training",
  "consent": true,
  "conversationId": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
}
```

#### Success Response (`HTTP 200`):
```json
{
  "success": true,
  "message": "Thank you! Our advisory team will reach out with the relevant details."
}
```
