# API Documentation 📚

## Overview
This document describes the API endpoints and data structures for the Legacy Moodle Admin System.

## Authentication

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@university.edu",
  "password": "secure_password"
  lol this is nt password dw haha its nt this easy
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "user_123",
      "email": "admin@university.edu",
      "role": "admin"
    }
  }
}
```

## Courses

### Get All Courses
```http
GET /api/courses
Authorization: Bearer <token>
```

### Create Course
```http
POST /api/courses
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Advanced Programming",
  "description": "Learn advanced programming concepts",
  "instructor": "Dr. Smith",
  "startDate": "2024-01-15",
  "endDate": "2024-05-15"
}
```

## Students

### Get All Students
```http
GET /api/students
Authorization: Bearer <token>
```

### Enroll Student
```http
POST /api/students/enroll
Authorization: Bearer <token>
Content-Type: application/json

{
  "studentId": "STU001",
  "courseId": "CS101"
}
```

## Assignments

### Get Course Assignments
```http
GET /api/courses/{courseId}/assignments
Authorization: Bearer <token>
```

### Create Assignment
```http
POST /api/assignments
Authorization: Bearer <token>
Content-Type: application/json

{
  "courseId": "CS101",
  "title": "Programming Assignment 1",
  "description": "Implement a basic calculator",
  "dueDate": "2024-02-15",
  "maxPoints": 100
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |

## Rate Limiting
- 100 requests per minute per IP
- 1000 requests per hour per authenticated user

## Data Models

### Course
```typescript
interface Course {
  id: string;
  name: string;
  description: string;
  instructor: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  studentCount: number;
}
```

### Student
```typescript
interface Student {
  id: string;
  name: string;
  email: string;
  enrollmentDate: string;
  courses: string[];
  grade: string;
}
```

### Assignment
```typescript
interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  dueDate: string;
  maxPoints: number;
  submissions: number;
}
```

---

*This API documentation is automatically generated from the TypeScript interfaces.*
