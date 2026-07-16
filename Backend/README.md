# Users API Documentation

## `POST /users/register`

Registers a new user in the application.

### Description
This endpoint creates a new user account by accepting user details and returning an authentication token with the created user data.

### Request URL
`/users/register`

### HTTP Method
`POST`

### Request Body
Content-Type: `application/json`

```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "yourPassword123"
}
```

### Required Fields
- `fullname.firstname` (string): at least 3 characters long
- `fullname.lastname` (string): at least 3 characters long
- `email` (string): must be a valid email format
- `password` (string): at least 6 characters long

### Success Response
- Status: `201 Created`
- Body:

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "fullname": {
      "firstname": "John",
      "lastname": "Doe"
    },
    "email": "john.doe@example.com",
    "socketId": null,
    "_id": "64f3f2a3e1b6c4d8a7f12345"
  }
}
```

> Example response a client receives after successfully registering a user.

### Validation Error Response
- Status: `400 Bad Request`
- Body:

```json
{
  "errors": [
    {
      "msg": "First name must be at least 3 characters long",
      "param": "fullname.firstname",
      "location": "body"
    }
  ]
}
```

### Notes
- Passwords are hashed before saving.
- The endpoint returns a JWT token for newly registered users.
