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
