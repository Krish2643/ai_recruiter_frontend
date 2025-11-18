# User Profile API Specification

This document specifies the API endpoints required for the user profile functionality in the frontend.

## Base URL
```
http://localhost:4000/v1
```

## Authentication
All endpoints require authentication via JWT token. The token should be sent in the `Authorization` header:
```
Authorization: Bearer <token>
```

---

## 1. Get Current User Profile

**Endpoint:** `GET /v1/users/me`

**Description:** Fetches the authenticated user's profile information.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "691c1b93d55d2b4f62afdc6c",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "candidate",
    "username": "johndoe",
    "first_name": "John",
    "last_name": "Doe",
    "fullname": "John Doe",
    "occupation": "Software Engineer",
    "companyName": "Tech Corp",
    "phone": "+1234567890",
    "language": "en",
    "availability": "Available now",
    "hourlyRate": "50",
    "skills": ["React", "TypeScript", "Node.js"],
    "bio": "Experienced software engineer with 5+ years in web development.",
    "location": "New York, USA",
    "pic": "https://example.com/avatar.jpg"
  }
}
```

**Response Fields:**
- `id` (string, required): User's unique identifier (MongoDB ObjectId)
- `name` (string, required): User's full name
- `email` (string, required): User's email address
- `role` (string, required): User's role (e.g., "candidate", "recruiter")
- `username` (string, optional): User's username
- `first_name` (string, optional): User's first name
- `last_name` (string, optional): User's last name
- `fullname` (string, optional): User's full name (can be derived from first_name + last_name)
- `occupation` (string, optional): User's job title/occupation
- `companyName` (string, optional): User's current company
- `phone` (string, optional): User's phone number
- `language` (string, optional): Preferred language code (e.g., "en", "es", "fr")
- `availability` (string, optional): Availability status (e.g., "Available now", "Not available", "Available in 2 weeks")
- `hourlyRate` (string, optional): Hourly rate (as string to support currency symbols)
- `skills` (array of strings, optional): List of user's skills
- `bio` (string, optional): User's biography/description
- `location` (string, optional): User's location
- `pic` (string, optional): URL to user's profile picture

**Error Response:**
```json
{
  "success": false,
  "message": "Unauthorized"
}
```

**Status Codes:**
- `200 OK`: Success
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found
- `500 Internal Server Error`: Server error

---

## 2. Update Current User Profile

**Endpoint:** `PATCH /v1/users/me`

**Description:** Updates the authenticated user's profile information. Only provided fields will be updated (partial update).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "fullname": "John Doe",
  "occupation": "Senior Software Engineer",
  "companyName": "Tech Corp Inc",
  "phone": "+1234567890",
  "email": "john@example.com",
  "username": "johndoe",
  "language": "en",
  "availability": "Available now",
  "hourlyRate": "75",
  "skills": ["React", "TypeScript", "Node.js", "Python"],
  "bio": "Experienced software engineer with 5+ years in web development. Specialized in React and Node.js.",
  "location": "New York, USA"
}
```

**Request Fields (all optional):**
- `fullname` (string): User's full name
- `occupation` (string): User's job title/occupation
- `companyName` (string): User's current company
- `phone` (string): User's phone number
- `email` (string): User's email address (if updating email, consider email verification)
- `username` (string): User's username
- `language` (string): Preferred language code (e.g., "en", "es", "fr")
- `availability` (string): Availability status (e.g., "Available now", "Not available", "Available in 2 weeks")
- `hourlyRate` (string): Hourly rate (as string to support currency symbols, e.g., "$50", "50", "50 USD")
- `skills` (array of strings): List of user's skills (e.g., `["React", "TypeScript", "Node.js"]`)
- `bio` (string): User's biography/description
- `location` (string): User's location

**Response Format:**
```json
{
  "success": true,
  "data": {
    "id": "691c1b93d55d2b4f62afdc6c",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "candidate",
    "username": "johndoe",
    "first_name": "John",
    "last_name": "Doe",
    "fullname": "John Doe",
    "occupation": "Senior Software Engineer",
    "companyName": "Tech Corp Inc",
    "phone": "+1234567890",
    "language": "en",
    "availability": "Available now",
    "hourlyRate": "75",
    "skills": ["React", "TypeScript", "Node.js", "Python"],
    "bio": "Experienced software engineer with 5+ years in web development. Specialized in React and Node.js.",
    "location": "New York, USA",
    "pic": "https://example.com/avatar.jpg"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Validation error: email must be a valid email address"
}
```

**Status Codes:**
- `200 OK`: Success
- `400 Bad Request`: Validation error (invalid data format)
- `401 Unauthorized`: Invalid or missing token
- `404 Not Found`: User not found
- `409 Conflict`: Email or username already exists (if updating email/username)
- `500 Internal Server Error`: Server error

---

## Implementation Notes

### 1. Partial Updates
The `PATCH` endpoint should support partial updates. Only the fields provided in the request body should be updated. Fields not included in the request should remain unchanged.

### 2. Field Validation
- **email**: Must be a valid email format and unique (if updating)
- **phone**: Should validate phone number format (optional)
- **skills**: Should be an array of strings, remove duplicates if needed
- **hourlyRate**: Can be a string to support currency symbols
- **language**: Should validate against supported language codes

### 3. Name Handling
- If `fullname` is provided, you may want to split it into `first_name` and `last_name` automatically
- If `first_name` and `last_name` are provided separately, you can combine them into `fullname`
- The frontend sends `fullname` as a single field

### 4. Skills Array
- The frontend sends skills as a comma-separated string that gets converted to an array
- Backend should accept an array of strings
- Consider trimming whitespace and removing empty strings
- Consider case normalization (e.g., all lowercase or title case)

### 5. Authentication
- Extract user ID from JWT token
- Only allow users to update their own profile
- Verify the token is valid and not expired

### 6. Response Consistency
- Always return the complete updated user object in the response
- Use the same response format as the GET endpoint
- Include all fields, even if they weren't updated

### 7. Error Handling
- Return descriptive error messages for validation failures
- Use appropriate HTTP status codes
- Return errors in the format: `{ "success": false, "message": "Error message" }`

---

## Example Implementation Flow

### GET /v1/users/me
1. Extract JWT token from Authorization header
2. Verify token and extract user ID
3. Query database for user by ID
4. Return user data in the specified format

### PATCH /v1/users/me
1. Extract JWT token from Authorization header
2. Verify token and extract user ID
3. Validate request body (check data types, formats)
4. Update only provided fields in database
5. Return updated user data in the specified format

---

## Testing Examples

### Test GET Request
```bash
curl -X GET http://localhost:4000/v1/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
```

### Test PATCH Request
```bash
curl -X PATCH http://localhost:4000/v1/users/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": "John Doe",
    "occupation": "Software Engineer",
    "skills": ["React", "TypeScript"],
    "bio": "Experienced developer"
  }'
```

---

## Frontend Integration

The frontend will:
1. Fetch user profile on page load using `GET /v1/users/me`
2. Display the profile data in editable form fields
3. On form submission, send updated fields using `PATCH /v1/users/me`
4. Handle loading states, success messages, and error messages
5. Update the UI with the response data

The frontend expects the response format to match exactly as specified above, with `success: true` and the user data in the `data` field.

