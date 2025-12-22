

# IMS Home Phone Subscriber Service

This repository contains an implementation of the **IMS Home Phone Subscriber Service**.

The project currently includes a **Node.js / Express backend API** that manages home phone subscribers on an IMS platform. A frontend interface may be added in a future iteration.

---

## Project Overview

The Subscriber Service exposes a REST API to manage **IMS home phone subscribers**, identified by a phone number.

Each subscriber includes:
- Authentication details
- Domain information
- Account status
- Provisioned features (e.g., call forwarding)

The backend is implemented with a clean, layered architecture and includes basic input validation.

---

## Project Structure

```

IMS-Home-Phone-Subscriber-Service/
├── backend/
│   ├── src/
│   │   ├── server.js        # Application entry point
│   │   ├── app.js           # Express app configuration
│   │   ├── routes/          # Route definitions
│   │   ├── controllers/     # HTTP request handlers
│   │   ├── services/        # Business logic
│   │   └── validators/      # Input validation
│   ├── package.json
│   ├── package-lock.json
│   └── node_modules/
└── README.md


```

---

## Backend API

### Base URL
```

http://localhost:3000

```

### Endpoints

#### GET Subscriber
```

GET /ims/subscriber/:phoneNumber

```
Retrieves a subscriber by phone number.

---

#### Add or Update Subscriber
```

PUT /ims/subscriber/:phoneNumber

````



**Path Parameters**

| Name | Type | Description |
|----|----|----|
| phoneNumber | string | Unique phone number identifying the subscriber |

**Request Body**

A JSON request body **is required** and must contain the following fields:

| Field | Type | Required | Description |
|----|----|----|----|
| username | string | yes | Subscriber username |
| password | string | yes | Subscriber password |
| domain | string | yes | IMS domain |
| status | string | yes | Subscriber status (`ACTIVE`, `INACTIVE`, `SUSPENDED`) |
| features | object | no | Provisioned subscriber features |



Request body example:
```json
{
  "username": "16045906403",
  "password": "p@ssw0rd!",
  "domain": "ims.mnc660.mcc302.3gppnetwork.org",
  "status": "ACTIVE",
  "features": {
    "callForwardNoReply": {
      "provisioned": true,
      "destination": "tel:+18675182800"
    }
  }
}
````

---

#### Delete Subscriber

```
DELETE /ims/subscriber/:phoneNumber
```

Removes a subscriber by phone number.

---

## Running the Backend

### Prerequisites

* Node.js (via `.nvmrc`)
* npm

### Install dependencies

```bash
cd backend
npm install
```

### Run in development mode

```bash
npm run dev
```

The server will start on:

```
http://localhost:3000
```

---

## Assumptions & Design Decisions

* **In-memory storage** is used for subscribers (no database).
* No authentication or authorization is implemented.
* Input validation is performed at the controller layer.
* The service is designed to be easily extended with persistent storage and additional features.

---

## Future Work

* Add a frontend interface that consumes the backend API
* Persist subscriber data using a database
* Add automated tests
* Enhance validation using a schema-based library

