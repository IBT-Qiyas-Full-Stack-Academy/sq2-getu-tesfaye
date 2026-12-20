
# NestJS Backend API – Project Documentation

## 1. Project Overview

This project is a REST API developed using **NestJS and TypeScript**. It provides functionality for user authentication, user management, product management, and order management.

## 2. Technologies Used

- NestJS
- TypeScript
- Node.js
- JWT Authentication
- DTO Validation
- Guards and Role-Based Authorization
- Postman
- Git and GitHub

## 3. Project Modules

| Module | Responsibility |
|---|---|
| Auth | User registration and login |
| Users | User management |
| Products | Create, view, search, update, and delete products |
| Orders | Manage customer orders |

## 4. Application Architecture

The application follows this request flow:

```text
Client (Postman)
      |
      v
Controller
      |
      v
DTO Validation
      |
      v
Service
      |
      v
Response
```

- **Controller:** Handles HTTP requests and responses.
- **DTO:** Defines and validates incoming request data.
- **Service:** Contains the application's business logic.
- **Guard:** Protects endpoints and checks user permissions.
- **Module:** Organizes related controllers and services.






## 5. Authentication and Authorization ////// AGRIMARKET connect farmer with buyyer

1. A user registers with their information.
2. The user logs in using email and password.
3. The server generates a JWT access token.
4. The client sends the token with protected requests.
5. Guards verify authentication and authorization.
6. Role-based access controls what each user can do.

Example roles:
- Farmer
- Buyer
- Admin

## 6. Main Features

### Authentication
- User registration
- User login
- JWT access token

### Users
- User information management
- Protected user endpoints

### Products
- Create products-farmer and admin
- View all products -all
- Search and filter products
- View a single product
- Update products-admin and farmer
- Delete products-farmer
- Check product ownership
ORDER PRODUCT: BUYER

### Orders
- Create orders
- View orders
- Update order information or status
- Manage order access and permissions

## 7. API Testing with Postman

Testing workflow:

1. Start the NestJS server.
2. Register a user.
3. Log in.
4. Copy the access token.
5. Select **Authorization → Bearer Token** in Postman.
6. Test protected API endpoints.
7. Verify the response and HTTP status codes.

## 8. Important HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 400 | Bad request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource not found |
| 500 | Internal server error |

## 9. What I Learned

- Building REST APIs with NestJS.
- Structuring backend applications with modules.
- Separating controllers and services.
- Implementing JWT authentication.
- Implementing role-based authorization.
- Validating incoming data with DTOs.
- Testing APIs using Postman.
- Collaborating using Git and GitHub.

## 10. Conclusion

This project helped me develop practical backend development skills using NestJS. I learned how to build structured REST APIs, secure endpoints, manage application logic, and test API functionality.

**Request Flow:** Client → Controller → DTO Validation → Service → Response.




## register

{ "name": "Abebe", 
"email": "abebe@test.com", 
"password": "Farmer123", 
"role": "farmer" }


## login
"email": "abebe@test.com",
 "password": "Farmer123"

 ## products //////////

 { "name": "Teff",
  "category": "grain",
   "price": 120.5, 
   "quantity": 50,
    "location": "Adama" }

## :id 

## patch : update selected things
{
  "quantity": 100
}

## delete

## put : update all things

{
  "name": "White Teff",
  "category": "grain",
  "price": 150,
  "quantity": 80,
  "location": "Adama",
  "description": "High-quality teff"
}


## orders //////////

## register 

{
  "name": "Abebe Buyer",
  "email": "buyer@example.com",
  "password": "Password123",
  "role": "buyer"
}

## login 
{
  "email": "buyer@example.com",
  "password": "Password123"
}

##  product id
{
  "productId": "aa24ae18-098c-44ed-b812-b019cf3b9498",
  "quantity": 5
}


