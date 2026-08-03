# Travlr Getaways - Full Stack Application

## Overview

Travlr Getaways is a full stack travel management application developed for CS465 Full Stack Development.

The application includes a customer-facing website and an Angular administrative application for managing travel packages. The project connects an Angular frontend to an Express.js REST API with MongoDB for data storage.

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

## Features

### Customer Website

- View available travel packages
- Display dynamic trip information
- Retrieve trip data from the backend API

### Administrative Application

- View trips
- Add new trips
- Edit existing trips
- Delete trips
- Manage trip information through Angular forms

## REST API Endpoints

The application uses RESTful API methods to communicate between the frontend and backend.

**GET all trips**
```
GET /api/trips
```

**GET a single trip**
```
GET /api/trips/:tripCode
```

**Create a trip**
```
POST /api/trips
```

**Update a trip**
```
PUT /api/trips/:tripCode
```

**Delete a trip**
```
DELETE /api/trips/:tripCode
```

## Database

MongoDB is used to store travel package information. Mongoose is used to define the trip model and handle communication between the Express backend and database.

Trip records contain:

- Trip code
- Name
- Length
- Start date
- Resort
- Price per person
- Image
- Description

## Testing

The application was tested using:

- Angular browser testing
- Postman API testing
- MongoDB Compass verification

CRUD functionality was verified by creating, retrieving, updating, and deleting trip records.

## Running the Application

Install dependencies:

```
npm install
```

Start the Express server:

```
npm start
```

Run the Angular application:

```
ng serve
```

# Author

Tyler Hubbell

SNHU  
CS465 Full Stack Development
