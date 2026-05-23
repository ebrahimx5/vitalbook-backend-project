# Medical Appointment Backend

## Overview
This is the backend of the Medical Appointment System.  
It is built with Node.js, Express, and MongoDB.  
The backend provides RESTful APIs to manage doctors and appointments.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose

## What Was Done
- Connected to MongoDB using Mongoose.
- Created a **Doctor model** with fields: name, age, language, experience, phone, email.
- Created an **Appointment model** with fields: patientName, doctorId, date, time.
- Implemented REST endpoints:
  - `GET /doctors` → Retrieve all doctors
  - `POST /doctors` → Add a new doctor
  - `GET /appointments` → Retrieve all appointments (with doctor info populated)
  - `POST /appointments` → Add a new appointment
- Tested endpoints using Postman.
- Inserted sample data directly into MongoDB with `insertMany`.

## Getting Started
1. Navigate to the backend folder:
   ```bash
   cd backend
   npm i 
   nodemon server.js
