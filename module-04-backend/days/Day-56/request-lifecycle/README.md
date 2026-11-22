
# Campus Events API

### CODEOPS – Module 4 | Day 56 Practical Exercise

A RESTful API built with NestJS and TypeScript that allows students to discover campus events, view event details, browse sessions, search events, filter by category, and use pagination.

## Project Description

The Campus Events API provides a simple way for students to access information about college events and their sessions.

The application uses in-memory arrays for data storage. No database is required.

## Technologies Used

- NestJS
- TypeScript
- Node.js
- REST API
- VS Code REST Client

## Features

- Retrieve all events
- Retrieve upcoming events
- Retrieve a single event by ID
- Retrieve sessions belonging to an event
- Retrieve a specific session
- Filter events by category
- Search events by title
- Retrieve published events
- Retrieve unpublished events
- Create new events
- Pagination

## Data Models

### Event

| Property | Type |
|---|---|
| id | string |
| title | string |
| description | string |
| location | string |
| eventDate | string |
| category | string |
| isPublished | boolean |

### Session

| Property | Type |
|---|---|
| id | string |
| eventId | string |
| title | string |
| startsAt | string |
| endsAt | string |
| room | string |

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/events` | Get all events |
| GET | `/events/upcoming` | Get upcoming events |
| GET | `/events/categories` | Get all categories |
| GET | `/events/published` | Get published events |
| GET | `/events/unpublished` | Get unpublished events |
| GET | `/events/category/:category` | Filter by category |
| GET | `/events/search?keyword=music` | Search events |
| GET | `/events/:id` | Get one event |
| GET | `/events/:eventId/sessions` | Get event sessions |
| GET | `/events/:eventId/sessions/:sessionId` | Get one session |
| GET | `/events/pagination?page=1&limit=5` | Paginate events |
| POST | `/events` | Create an event |

## Installation




### 3. Install dependencies


npm install


### 4. Start the development server


npm run start:dev


The API runs at:

`http://localhost:3000`

## API Testing

The API can be tested using the REST Client extension in Visual Studio Code.

1. Install the REST Client extension.
2. Open `requests.http`.
3. Start the NestJS application.
4. Click **Send Request** above each request.
5. View the JSON response.

### Example: Get all events

http
GET http://localhost:3000/events


### Example: Search events

http
GET http://localhost:3000/events/search?keyword=music


### Example: Pagination

http
GET http://localhost:3000/events/pagination?page=1&limit=5
```

### Example: Create an event

http
POST http://localhost:3000/events
Content-Type: application/json

{
  "id": "6",
  "title": "Programming Workshop",
  "description": "Learn TypeScript",
  "location": "Room 10",
  "eventDate": "2027-06-15",
  "category": "Technology",
  "isPublished": true
}


## Project Structure

text
src/
├── events/
│   ├── events.controller.ts
│   ├── events.service.ts
│   └── events.module.ts
├── types/
│   ├── event.type.ts
│   └── session.type.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts

requests.http
README.md
package.json


## Learning Objectives

This project demonstrates practical knowledge of:

- NestJS routing and controllers
- Dependency injection
- Route parameters using `@Param()`
- Query parameters using `@Query()`
- Request bodies using `@Body()`
- Filtering and searching
- Pagination
- TypeScript interfaces and types
- NestJS modules and services

## Data Storage

The application uses in-memory arrays to store events and sessions. Data is temporary and resets when the server restarts.

## Author

**Getu Tesfaye**
