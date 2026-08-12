# Travlr Getaways - Full Stack Application

## Overview

Travlr Getaways is a full stack travel management application developed for CS465 Full Stack Development at Southern New Hampshire University.

The application includes a customer-facing website and an Angular administrative application for managing travel packages. The project connects an Angular frontend to an Express.js REST API with MongoDB for data storage and includes JWT-based authentication for secured administrative operations.

## Technologies Used

- Angular
- TypeScript
- JavaScript
- HTML/CSS
- Bootstrap
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- JSON Web Tokens (JWT)

## Features

### Customer Website

- View available travel packages
- Display dynamic trip information
- Retrieve trip data from the backend REST API
- Display trip details stored in MongoDB

### Administrative Application

- User login and logout
- JWT-based authentication
- View available trips
- Add new trips
- Edit existing trips
- Delete trips
- Manage trip information through Angular forms
- Conditionally display administrative controls based on authentication status
- Store authentication tokens in browser storage
- Automatically attach JWT credentials to secured API requests using an Angular HTTP interceptor

## Authentication and Security

The application uses Passport.js and JSON Web Tokens (JWT) to authenticate users and protect selected administrative API operations.

Users authenticate through the Angular administrative application using their registered credentials. After a successful login, the Express backend generates a JWT that is returned to the Angular application.

The Angular application stores the JWT in browser storage and uses an HTTP interceptor to automatically attach the token to API requests using the Authorization header.

```text
Authorization: Bearer <JWT>
```

The backend verifies the token before allowing protected operations. The Angular interface also checks authentication status before displaying controls such as the Add Trip and Edit Trip buttons.

Passwords are not stored directly. User authentication information is stored using password hashes and salts.

## Application Architecture

Travlr Getaways uses a full stack architecture consisting of several connected components.

### Frontend

The administrative frontend is built with Angular and TypeScript. Angular components provide the user interface for viewing and managing travel packages.

Angular services communicate with the REST API and handle authentication functionality.

### Backend

The backend is built with Node.js and Express.js. Express routes expose RESTful API endpoints that allow the frontend to retrieve and modify application data.

### Database

MongoDB is used for persistent application data. Mongoose provides schemas and models for communication between the Express application and MongoDB.

### Authentication

Passport.js is used for authentication, while JWTs are used to maintain authenticated sessions between the Angular client and Express API.

## REST API Endpoints

The application uses RESTful API methods to communicate between the frontend and backend.

### Trip Endpoints

**GET all trips**

```text
GET /api/trips
```

Retrieves all available travel packages.

**GET a single trip**

```text
GET /api/trips/:tripCode
```

Retrieves a specific trip using its unique trip code.

**Create a trip**

```text
POST /api/trips
```

Creates a new travel package.

**Update a trip**

```text
PUT /api/trips/:tripCode
```

Updates an existing travel package using its trip code.

**Delete a trip**

```text
DELETE /api/trips/:tripCode
```

Deletes an existing travel package.

### Authentication Endpoints

**Register a user**

```text
POST /api/register
```

Creates a new user account and generates authentication information.

**Login**

```text
POST /api/login
```

Authenticates an existing user and returns a JSON Web Token.

## Database

MongoDB is used to store application data, while Mongoose defines the schemas and models used by the Express backend.

### Trip Data

Trip records contain information including:

- Trip code
- Name
- Length
- Start date
- Resort
- Price per person
- Image
- Description

### User Data

User records contain information used for authentication, including:

- Name
- Email address
- Password hash
- Password salt

The application uses the stored hash and salt to validate user credentials without storing plaintext passwords.

## Angular Authentication Components

The administrative Angular application contains several components and services used to support authentication.

### Authentication Service

The authentication service manages:

- Login requests
- Registration requests
- JWT storage
- JWT retrieval
- Logout functionality
- Authentication status
- Current user information

### Browser Storage

The JWT is stored in browser local storage using the key:

```text
travlr-token
```

### HTTP Interceptor

The Angular HTTP interceptor retrieves the JWT from the authentication service and adds it to authenticated API requests.

This allows secured requests to automatically include the required Authorization header without adding authentication logic individually to every API call.

### Navigation

The Angular navigation bar changes depending on authentication status.

Logged-out users are shown the login option, while authenticated users are provided with the logout option.

Administrative controls such as Add Trip and Edit Trip are also conditionally displayed based on whether the user is authenticated.

## Testing

The application was tested throughout development using several methods.

Testing included:

- Angular browser testing
- Postman API testing
- MongoDB Compass verification
- REST API endpoint testing
- User registration testing
- User login testing
- JWT generation and verification
- Authenticated API requests
- Unauthenticated API requests
- Trip creation testing
- Trip retrieval testing
- Trip update testing
- Trip deletion testing

CRUD functionality was verified by creating, retrieving, updating, and deleting trip records.

Authentication functionality was verified by registering and logging in users, generating JWTs, and confirming that authenticated users could successfully perform protected trip operations.

The JWT interceptor was also tested by editing a trip through the Angular administrative application and verifying that the secured request was successfully accepted by the Express backend.

## Running the Application

The application requires MongoDB, the Express backend, and the Angular administrative frontend to be running.

### 1. Install Dependencies

From the project root:

```bash
npm install
```

Install Angular application dependencies from the `app_admin` directory if necessary:

```bash
cd app_admin
npm install
```

### 2. Start MongoDB

Make sure the MongoDB service is running before starting the backend application.

### 3. Start the Express Backend

From the project root:

```bash
npm start
```

The Express server runs the REST API used by the application.

### 4. Start the Angular Administrative Application

Navigate to the Angular administrative application:

```bash
cd app_admin
```

Start the Angular development server:

```bash
ng serve
```

The Angular application can then be accessed in the browser at:

```text
http://localhost:4200
```

## Project Structure

The project separates the frontend, API, models, controllers, authentication configuration, and Angular administrative functionality into organized directories.

Key areas include:

```text
app_admin/
```

Contains the Angular administrative application.

```text
app_api/
```

Contains the Express REST API, controllers, routes, models, and authentication configuration.

```text
app_api/config/
```

Contains Passport authentication configuration.

```text
app_api/controllers/
```

Contains API controller logic, including authentication functionality.

```text
app_api/models/
```

Contains Mongoose models for application data and users.

```text
app_admin/src/app/services/
```

Contains Angular services for trip data and authentication.

```text
app_admin/src/app/utils/
```

Contains the JWT HTTP interceptor used to attach authentication tokens to secured requests.

## Course

This application was developed as part of:

**CS465 - Full Stack Development**

Southern New Hampshire University

## Author

Tyler Hubbell
