# User Registration Endpoint Documentation

## Endpoint

`POST /users/register`

## Description
Registers a new user in the system. The endpoint expects user details in the request body, validates the input, hashes the password, creates the user, and returns a JWT token along with the user data.

## Request Body
Send a JSON object with the following structure:

```
{
  "fullname": {
    "firstname": "string (min 3 chars, required)",
    "lastname": "string (min 3 chars, required)"
  },
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

### Example
```
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "secret123"
}
```

## Responses

- **201 Created**
  - Registration successful. Returns a JWT token and the created user object.
  - Example:
    ```json
    {
      "token": "<jwt_token>",
      "user": {
        "_id": "<user_id>",
        "fullname": {
          "firstname": "John",
          "lastname": "Doe"
        },
        "email": "john.doe@example.com"
      }
    }
    ```

- **400 Bad Request**
  - Validation failed. Returns an array of error messages.
  - Example:
    ```json
    {
      "errors": [
        { "msg": "Please enter a valid email", "param": "email", ... },
        { "msg": "Password should be at least 6 characters long", "param": "password", ... }
      ]
    }
    ```


---

# User Login Endpoint Documentation

## Endpoint

`POST /users/login`

## Description
Authenticates a user with email and password. If the credentials are valid, returns a JWT token and user data.

## Request Body
Send a JSON object with the following structure:

```
{
  "email": "string (valid email, required)",
  "password": "string (min 6 chars, required)"
}
```

### Example
```
{
  "email": "john.doe@example.com",
  "password": "secret123"
}
```

## Responses

- **200 OK**
  - Login successful. Returns a JWT token and the user object.
  - Example:
    ```json
    {
      "token": "<jwt_token>",
      "user": {
        "_id": "<user_id>",
        "fullname": {
          "firstname": "John",
          "lastname": "Doe"
        },
        "email": "john.doe@example.com"
      }
    }
    ```

- **400 Bad Request**
  - Validation failed. Returns an array of error messages.
  - Example:
    ```json
    {
      "errors": [
        { "msg": "Please enter a valid email", "param": "email", ... },
        { "msg": "Password should be at least 6 characters long", "param": "password", ... }
      ]
    }
    ```

- **401 Unauthorized**
  - Invalid email or password.
  - Example:
    ```json
    {
      "message": "Invalid email or password"
    }
    ```

## Notes
- Both fields are required.
- Password is not returned in the response.

---

# User Profile Endpoint Documentation

## Endpoint

`GET /users/profile`

## Description
Retrieves the profile information of the currently authenticated user.

## Authentication
Requires a valid JWT token in one of the following:
- Cookie named 'token'
- Authorization header with Bearer scheme

## Responses

- **200 OK**
  - Returns the user profile data
  - Example:
    ```json
    {
      "_id": "<user_id>",
      "fullname": {
        "firstname": "John",
        "lastname": "Doe"
      },
      "email": "john.doe@example.com"
    }
    ```

- **401 Unauthorized**
  - When no token is provided or token is invalid
  - Example:
    ```json
    {
      "message": "No token, authorization denied"
    }
    ```

## Notes
- Requires authentication
- Password is not included in the response

---

# User Logout Endpoint Documentation

## Endpoint

`GET /users/logout`

## Description
Logs out the currently authenticated user by invalidating their token and clearing the cookie.

## Authentication
Requires a valid JWT token in one of the following:
- Cookie named 'token'
- Authorization header with Bearer scheme

## Responses

- **200 OK**
  - Logout successful
  - Example:
    ```json
    {
      "message": "Logged out successfully"
    }
    ```

- **401 Unauthorized**
  - When no token is provided
  - Example:
    ```json
    {
      "message": "No token, authorization denied"
    }
    ```

## Notes
- Requires authentication
- The token will be blacklisted and can't be used again
- Clears the token cookie if it exists

---

# Captain Endpoints Documentation

# 1. Captain Registration

## Endpoint
`POST /captains/register`

## Description
Registers a new captain in the system with vehicle details. Creates a captain profile and returns authentication token.

## Request Body
```json
{
  "fullname": {
    "firstname": "string",  // Required, minimum 3 characters
    "lastname": "string"    // Optional
  },
  "email": "string",       // Required, must be valid email format and unique
  "password": "string",    // Required, minimum 6 characters
  "vehicle": {
    "color": "string",     // Required, minimum 3 characters
    "plate": "string",     // Required, minimum 3 characters
    "capacity": "number",  // Required, minimum value of 1
    "vehicleType": "string" // Required, must be one of: 'car', 'bike', 'auto'
  }
}
```

## Responses

### Success Response - 201 Created
```json
{
  "token": "string", // JWT authentication token
  "captain": {
    "_id": "string", // MongoDB ObjectId
    "fullname": {
      "firstname": "string",
      "lastname": "string"
    },
    "email": "string",
    "vehicle": {
      "color": "string",
      "plate": "string",
      "capacity": "number",
      "vehicleType": "string"
    }
  }
}
```

### Error Responses
- **400 Bad Request** - Validation Error
```json
{
  "errors": [
    {
      "msg": "string",     // Error message
      "param": "string",   // Field that caused the error
      "location": "body"   // Location of the error
    }
  ]
}
```

- **400 Bad Request** - Email Already Exists
```json
{
  "message": "Captain with this email already exists"
}
```

---

# 2. Captain Login

## Endpoint
`POST /captains/login`

## Description
Authenticates a captain using email and password.

## Request Body
```json
{
  "email": "string",    // Required, must be valid email
  "password": "string"  // Required, minimum 6 characters
}
```

## Responses

### Success Response - 200 OK
```json
{
  "token": "string", // JWT authentication token
  "captain": {
    "_id": "string",
    "fullname": {
      "firstname": "string",
      "lastname": "string"
    },
    "email": "string",
    "vehicle": {
      "color": "string",
      "plate": "string",
      "capacity": "number",
      "vehicleType": "string"
    }
  }
}
```

### Error Responses
- **401 Unauthorized**
```json
{
  "message": "Invalid email or password"
}
```

- **400 Bad Request** - Validation Error
```json
{
  "errors": [
    {
      "msg": "Invalid email",
      "param": "email"
    }
  ]
}
```

---

# 3. Captain Profile

## Endpoint
`GET /captains/profile`

## Description
Retrieves the profile of the currently authenticated captain.

## Authentication
Required. Send token in one of these ways:
- Cookie named 'token'
- Authorization header: `Bearer <token>`

## Response

### Success Response - 200 OK
```json
{
  "captain": {
    "_id": "string",
    "fullname": {
      "firstname": "string",
      "lastname": "string"
    },
    "email": "string",
    "vehicle": {
      "color": "string",
      "plate": "string",
      "capacity": "number",
      "vehicleType": "string"
    }
  }
}
```

### Error Response
- **401 Unauthorized**
```json
{
  "message": "No token, authorization denied"
}
```

---

# 4. Captain Logout

## Endpoint
`GET /captains/logout`

## Description
Logs out the currently authenticated captain by invalidating their token.

## Authentication
Required. Send token in one of these ways:
- Cookie named 'token'
- Authorization header: `Bearer <token>`

## Responses

### Success Response - 200 OK
```json
{
  "message": "Logged out successfully"
}
```

### Error Response
- **401 Unauthorized**
```json
{
  "message": "No token, authorization denied"
}
```

## Notes
- The token will be blacklisted after logout
- Cookie will be cleared if present
- Token cannot be reused after logout


## Get Fare Endpoint Documentation

### Endpoint

`GET /rides/get-fare`

### Description
Calculates the fare for a ride based on the pickup and destination locations.

### Authentication
Requires a valid JWT token in one of the following:
- Cookie named 'token'
- Authorization header with Bearer scheme

### Query Parameters
Send the following query parameters:

- `pickup` (string, required): The pickup location.
- `destination` (string, required): The destination location.

#### Example
```
GET /rides/get-fare?pickup=123+Main+St&destination=456+Elm+St
```

### Responses

- **200 OK**
  - Returns the calculated fare for different vehicle types.
  - Example:
    ```json
    {
      "auto": 50.5,
      "car": 120.75,
      "moto": 40.25
    }
    ```

- **400 Bad Request**
  - Validation failed. Returns an array of error messages.
  - Example:
    ```json
    {
      "errors": [
        { "msg": "Invalid pickup address", "param": "pickup", ... },
        { "msg": "Invalid destination address", "param": "destination", ... }
      ]
    }
    ```

- **401 Unauthorized**
  - When no token is provided or the token is invalid.
  - Example:
    ```json
    {
      "message": "Unauthorized"
    }
    ```

### Notes
- Both `pickup` and `destination` are required.
- The response includes fares for `auto`, `car`, and `moto` vehicle types.