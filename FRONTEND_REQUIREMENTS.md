# Frontend Requirements Documentation for Backend Developer

This document outlines all pages, components, and API endpoints needed for the AI Recruiter Frontend application.

---

## **Table of Contents**
1. [Authentication](#authentication)
2. [Home/Dashboard Page](#homedashboard-page)
3. [Job Applications Page](#job-applications-page)
4. [Progress Tracker Page](#progress-tracker-page)
5. [Documents Page](#documents-page)
6. [AI Assistant Page](#ai-assistant-page)

---

## **Authentication**

### **Already Implemented:**
- ✅ POST `/v1/auth/register` - User registration
- ✅ POST `/v1/auth/login` - User login
- ⚠️ GET `/v1/auth/user` - Get current user (needs implementation)

### **Response Format:**
All auth endpoints should return:
```json
{
  "success": true,
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "user_id_string",
      "name": "User Name",
      "email": "user@example.com",
      "role": "candidate"
    }
  }
}
```

---

## **Home/Dashboard Page**

**Route:** `/` (Default Page)

### **Components:**

#### **1. Entry Callout**
- **Purpose:** Welcome message/banner
- **Data Needed:** None (static content)

#### **2. Stats Cards**
- **Purpose:** Display key metrics
- **Data Needed:**
  - Total Applications count
  - Interviews Scheduled count
  - Offers Received count

**API Endpoint Needed:**
```
GET /v1/dashboard/stats
Response:
{
  "success": true,
  "data": {
    "totalApplications": 25,
    "interviewsScheduled": 3,
    "offersReceived": 1
  }
}
```

#### **3. Quick Action Cards (Options)**
- **Purpose:** Navigation cards to main features
- **Cards:**
  1. AI Coach → `/ai-assistant`
  2. Job Applications → `/job-applications`
  3. Upload Documents → `/documents`
  4. Progress Tracker → `/progress-tracker`
- **Data Needed:** None (static navigation)

---

## **Job Applications Page**

**Route:** `/job-applications`

### **Features:**
1. **View Toggle:** Switch between List view and Pipeline (Kanban) view
2. **Add Job Application:** Modal form to add new application
3. **Edit Job Application:** Edit existing applications
4. **Delete Job Application:** Remove applications
5. **Filter & Search:** Filter by status, search by company/job title
6. **Bulk Actions:** Select multiple applications for bulk operations

### **Data Structure:**
```typescript
interface JobApplication {
  id: string;                    // Unique identifier
  jobTitle: string;              // e.g., "Senior Frontend Developer"
  companyName: string;           // e.g., "Tech Corp"
  applicationDate: string;       // ISO date string: "2024-01-15"
  status: 'Applied' | 'Interview' | 'Offer' | 'Rejected';
  notes?: string;                // Optional notes
  companyLogo?: string;          // Optional logo URL/filename
  location?: string;             // e.g., "San Francisco, CA" or "Remote"
  salary?: string;               // e.g., "$120k - $150k"
  createdAt?: string;            // ISO date string
  updatedAt?: string;            // ISO date string
}
```

### **API Endpoints Needed:**

#### **1. Get All Job Applications**
```
GET /v1/job-applications
Query Parameters:
  - status?: 'Applied' | 'Interview' | 'Offer' | 'Rejected' | 'all'
  - search?: string (search in jobTitle, companyName)
  - page?: number (default: 1)
  - limit?: number (default: 10)
  - sortBy?: 'date' | 'company' | 'status' (default: 'date')
  - sortOrder?: 'asc' | 'desc' (default: 'desc')

Response:
{
  "success": true,
  "data": {
    "applications": [
      {
        "id": "app_id_1",
        "jobTitle": "Senior Frontend Developer",
        "companyName": "Tech Corp",
        "applicationDate": "2024-01-15",
        "status": "Interview",
        "notes": "Second round interview scheduled",
        "companyLogo": "tech-corp-logo.png",
        "location": "San Francisco, CA",
        "salary": "$120k - $150k",
        "createdAt": "2024-01-15T10:00:00Z",
        "updatedAt": "2024-01-15T10:00:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3
    }
  }
}
```

#### **2. Get Single Job Application**
```
GET /v1/job-applications/:id

Response:
{
  "success": true,
  "data": {
    "id": "app_id_1",
    "jobTitle": "Senior Frontend Developer",
    "companyName": "Tech Corp",
    "applicationDate": "2024-01-15",
    "status": "Interview",
    "notes": "Second round interview scheduled",
    "companyLogo": "tech-corp-logo.png",
    "location": "San Francisco, CA",
    "salary": "$120k - $150k",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

#### **3. Create Job Application**
```
POST /v1/job-applications
Body:
{
  "jobTitle": "Senior Frontend Developer",
  "companyName": "Tech Corp",
  "applicationDate": "2024-01-15",
  "status": "Applied",
  "notes": "Applied through LinkedIn",
  "location": "San Francisco, CA",
  "salary": "$120k - $150k"
}

Response:
{
  "success": true,
  "data": {
    "id": "new_app_id",
    "jobTitle": "Senior Frontend Developer",
    "companyName": "Tech Corp",
    "applicationDate": "2024-01-15",
    "status": "Applied",
    "notes": "Applied through LinkedIn",
    "location": "San Francisco, CA",
    "salary": "$120k - $150k",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-15T10:00:00Z"
  }
}
```

#### **4. Update Job Application**
```
PUT /v1/job-applications/:id
Body:
{
  "jobTitle": "Senior Frontend Developer",
  "companyName": "Tech Corp",
  "applicationDate": "2024-01-15",
  "status": "Interview",
  "notes": "Updated notes",
  "location": "San Francisco, CA",
  "salary": "$120k - $150k"
}

Response:
{
  "success": true,
  "data": {
    "id": "app_id_1",
    "jobTitle": "Senior Frontend Developer",
    "companyName": "Tech Corp",
    "applicationDate": "2024-01-15",
    "status": "Interview",
    "notes": "Updated notes",
    "location": "San Francisco, CA",
    "salary": "$120k - $150k",
    "createdAt": "2024-01-15T10:00:00Z",
    "updatedAt": "2024-01-16T10:00:00Z"
  }
}
```

#### **5. Delete Job Application**
```
DELETE /v1/job-applications/:id

Response:
{
  "success": true,
  "message": "Job application deleted successfully"
}
```

#### **6. Bulk Delete (Optional)**
```
DELETE /v1/job-applications/bulk
Body:
{
  "ids": ["app_id_1", "app_id_2", "app_id_3"]
}

Response:
{
  "success": true,
  "message": "3 job applications deleted successfully"
}
```

---

## **Progress Tracker Page**

**Route:** `/progress-tracker`

### **Components:**

#### **1. Progress Filters**
- **Purpose:** Filter data by date range and status
- **Filters:**
  - Date Range: Last 7 days, 30 days, 90 days, All time
  - Status: All, Applied, Interview, Offer, Rejected

#### **2. Progress KPIs (Key Performance Indicators)**
- **Purpose:** Display summary statistics
- **Metrics:**
  1. Total Applications (with % change from last month)
  2. Interviews Scheduled (with % change)
  3. Offers Received (with % change)
  4. Rejections (with % change)

**API Endpoint Needed:**
```
GET /v1/progress/kpis
Query Parameters:
  - dateRange?: '7' | '30' | '90' | 'all' (default: '30')
  - status?: 'Applied' | 'Interview' | 'Offer' | 'Rejected' | 'all' (default: 'all')

Response:
{
  "success": true,
  "data": {
    "totalApplications": 25,
    "totalApplicationsChange": 12,  // % change from previous period
    "interviewsScheduled": 8,
    "interviewsScheduledChange": 5,
    "offersReceived": 3,
    "offersReceivedChange": 2,
    "rejections": 14,
    "rejectionsChange": -8  // negative means decrease
  }
}
```

#### **3. Progress Charts**
- **Purpose:** Visualize progress over time
- **Charts Needed:**
  1. Applications Over Time (Line/Area chart)
  2. Status Distribution (Pie/Donut chart)
  3. Application Status Timeline

**API Endpoint Needed:**
```
GET /v1/progress/charts
Query Parameters:
  - dateRange?: '7' | '30' | '90' | 'all' (default: '30')
  - status?: 'Applied' | 'Interview' | 'Offer' | 'Rejected' | 'all' (default: 'all')

Response:
{
  "success": true,
  "data": {
    "applicationsOverTime": [
      {
        "date": "2024-01-01",
        "count": 2
      },
      {
        "date": "2024-01-02",
        "count": 5
      }
      // ... more data points
    ],
    "statusDistribution": {
      "Applied": 10,
      "Interview": 8,
      "Offer": 3,
      "Rejected": 4
    },
    "timeline": [
      {
        "date": "2024-01-15",
        "event": "Applied",
        "applicationId": "app_id_1",
        "jobTitle": "Senior Frontend Developer",
        "companyName": "Tech Corp"
      }
      // ... more timeline events
    ]
  }
}
```

#### **4. Recent Activity**
- **Purpose:** Show recent application updates
- **Data Needed:** Recent status changes, new applications, etc.

**API Endpoint Needed:**
```
GET /v1/progress/activity
Query Parameters:
  - limit?: number (default: 10)

Response:
{
  "success": true,
  "data": {
    "activities": [
      {
        "id": "activity_id_1",
        "type": "status_change" | "application_created" | "application_updated",
        "applicationId": "app_id_1",
        "jobTitle": "Senior Frontend Developer",
        "companyName": "Tech Corp",
        "description": "Status changed from Applied to Interview",
        "timestamp": "2024-01-15T10:00:00Z"
      }
      // ... more activities
    ]
  }
}
```

---

## **Documents Page**

**Route:** `/documents`

### **Features:**
1. **Upload Documents:** Upload CV, Cover Letter, Certificates
2. **Document List:** View all uploaded documents
3. **Document Preview:** Preview documents
4. **Download Documents:** Download documents
5. **Delete Documents:** Remove documents
6. **Document Status:** Quick status indicators

### **Data Structure:**
```typescript
interface Document {
  id: string;                    // Unique identifier
  name: string;                  // Display name
  type: 'cv' | 'cover-letter' | 'certificate';
  fileName: string;              // Original filename
  uploadDate: string;            // ISO date string
  size: number;                  // File size in bytes
  url: string;                   // Download/preview URL
  mimeType?: string;             // e.g., "application/pdf"
}
```

### **API Endpoints Needed:**

#### **1. Get All Documents**
```
GET /v1/documents
Query Parameters:
  - type?: 'cv' | 'cover-letter' | 'certificate' | 'all' (default: 'all')
  - page?: number (default: 1)
  - limit?: number (default: 10)

Response:
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "doc_id_1",
        "name": "John Doe - Software Developer Resume",
        "type": "cv",
        "fileName": "john_doe_resume.pdf",
        "uploadDate": "2024-01-15T10:00:00Z",
        "size": 2621440,  // 2.5MB in bytes
        "url": "https://storage.example.com/documents/doc_id_1.pdf",
        "mimeType": "application/pdf"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

#### **2. Upload Document**
```
POST /v1/documents
Content-Type: multipart/form-data

Form Data:
  - file: File (required)
  - name: string (required) - Display name
  - type: 'cv' | 'cover-letter' | 'certificate' (required)

Response:
{
  "success": true,
  "data": {
    "id": "new_doc_id",
    "name": "John Doe - Software Developer Resume",
    "type": "cv",
    "fileName": "john_doe_resume.pdf",
    "uploadDate": "2024-01-15T10:00:00Z",
    "size": 2621440,
    "url": "https://storage.example.com/documents/new_doc_id.pdf",
    "mimeType": "application/pdf"
  }
}
```

#### **3. Get Document**
```
GET /v1/documents/:id

Response:
{
  "success": true,
  "data": {
    "id": "doc_id_1",
    "name": "John Doe - Software Developer Resume",
    "type": "cv",
    "fileName": "john_doe_resume.pdf",
    "uploadDate": "2024-01-15T10:00:00Z",
    "size": 2621440,
    "url": "https://storage.example.com/documents/doc_id_1.pdf",
    "mimeType": "application/pdf"
  }
}
```

#### **4. Update Document (Metadata)**
```
PUT /v1/documents/:id
Body:
{
  "name": "Updated Resume Name"
}

Response:
{
  "success": true,
  "data": {
    "id": "doc_id_1",
    "name": "Updated Resume Name",
    "type": "cv",
    "fileName": "john_doe_resume.pdf",
    "uploadDate": "2024-01-15T10:00:00Z",
    "size": 2621440,
    "url": "https://storage.example.com/documents/doc_id_1.pdf",
    "mimeType": "application/pdf"
  }
}
```

#### **5. Delete Document**
```
DELETE /v1/documents/:id

Response:
{
  "success": true,
  "message": "Document deleted successfully"
}
```

#### **6. Get Document Status Summary**
```
GET /v1/documents/status

Response:
{
  "success": true,
  "data": {
    "totalDocuments": 5,
    "cvCount": 2,
    "coverLetterCount": 2,
    "certificateCount": 1,
    "totalSize": 10485760  // Total size in bytes (10MB)
  }
}
```

#### **7. Download Document**
```
GET /v1/documents/:id/download
Response: File stream with appropriate Content-Type header
```

---

## **AI Assistant Page**

**Route:** `/ai-assistant`

### **Features:**
1. **Chat Interface:** Real-time chat with AI assistant
2. **Message History:** View previous conversations
3. **Quick Suggestions:** Pre-defined prompts
4. **Voice Input:** (Future feature - not implemented yet)
5. **Text-to-Speech:** (Future feature - not implemented yet)

### **Data Structure:**
```typescript
interface Message {
  id: string;                    // Unique identifier
  type: 'user' | 'ai';          // Message sender type
  content: string;               // Message text
  timestamp: Date;               // When message was sent
  conversationId?: string;       // Group messages in conversations
}
```

### **API Endpoints Needed:**

#### **1. Send Message to AI**
```
POST /v1/ai-assistant/chat
Body:
{
  "message": "Can you review my CV?",
  "conversationId": "conv_id_1"  // Optional: to continue a conversation
}

Response:
{
  "success": true,
  "data": {
    "messageId": "msg_id_1",
    "response": "I'd be happy to review your CV! Please upload it or share the key sections...",
    "conversationId": "conv_id_1",
    "timestamp": "2024-01-15T10:00:00Z"
  }
}
```

#### **2. Get Conversation History**
```
GET /v1/ai-assistant/conversations
Query Parameters:
  - page?: number (default: 1)
  - limit?: number (default: 10)

Response:
{
  "success": true,
  "data": {
    "conversations": [
      {
        "id": "conv_id_1",
        "title": "CV Review Discussion",
        "lastMessage": "I'd be happy to review your CV!",
        "lastMessageTime": "2024-01-15T10:00:00Z",
        "messageCount": 5
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 3,
      "totalPages": 1
    }
  }
}
```

#### **3. Get Messages in Conversation**
```
GET /v1/ai-assistant/conversations/:conversationId/messages
Query Parameters:
  - page?: number (default: 1)
  - limit?: number (default: 50)

Response:
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "msg_id_1",
        "type": "user",
        "content": "Can you review my CV?",
        "timestamp": "2024-01-15T10:00:00Z"
      },
      {
        "id": "msg_id_2",
        "type": "ai",
        "content": "I'd be happy to review your CV!",
        "timestamp": "2024-01-15T10:00:01Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 50,
      "total": 2,
      "totalPages": 1
    }
  }
}
```

#### **4. Delete Conversation**
```
DELETE /v1/ai-assistant/conversations/:conversationId

Response:
{
  "success": true,
  "message": "Conversation deleted successfully"
}
```

---

## **General API Requirements**

### **Authentication:**
- All endpoints (except auth endpoints) require Bearer token authentication
- Header: `Authorization: Bearer <token>`

### **Error Response Format:**
```json
{
  "success": false,
  "message": "Error message here",
  "errors": {
    "fieldName": ["Error message for this field"]
  }
}
```

### **HTTP Status Codes:**
- `200` - Success
- `201` - Created (for POST requests)
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

### **Pagination:**
All list endpoints should support pagination:
- Query params: `page` (default: 1), `limit` (default: 10)
- Response includes pagination metadata

### **Filtering & Sorting:**
- Support filtering by relevant fields
- Support sorting by date, name, etc.
- Query params: `sortBy`, `sortOrder` (asc/desc)

---

## **Priority Order for Implementation**

1. **High Priority:**
   - ✅ Authentication (Register, Login) - DONE
   - ⚠️ GET `/v1/auth/user` - NEEDS IMPLEMENTATION
   - Job Applications CRUD operations
   - Documents CRUD operations

2. **Medium Priority:**
   - Dashboard stats
   - Progress Tracker KPIs and charts
   - AI Assistant chat

3. **Low Priority:**
   - Bulk operations
   - Advanced filtering
   - Export functionality

---

## **Notes for Backend Developer**

1. **User Context:** All endpoints should automatically filter data by the authenticated user (from JWT token)
2. **File Storage:** Documents need to be stored securely and URLs should be accessible
3. **AI Integration:** The AI Assistant will need integration with an AI service (OpenAI, etc.)
4. **Real-time Updates:** Consider WebSocket support for real-time updates (optional)
5. **Rate Limiting:** Implement rate limiting for AI Assistant endpoints
6. **File Size Limits:** Set reasonable file size limits for document uploads (e.g., 10MB)

---

## **Additional Pages (Template/Demo Pages)**

The application also includes many template pages from the UI framework:
- **Account Pages:** Settings, billing, security, members management (template pages - no backend needed initially)
- **Profile Pages:** Various profile layouts (template pages - no backend needed initially)
- **Network Pages:** Social network features (template pages - no backend needed initially)

These are UI templates and can be implemented later if needed. Focus on the core functionality pages listed above first.

---

**Last Updated:** 2024-01-15

