# 🏥 Consent-Based Medical Record Access System

A secure, consent-driven medical records access platform with **emergency override**, built using the **MERN stack**. This system ensures patient privacy while allowing doctors temporary or emergency access to medical records, closely modeling real-world hospital workflows.

---

## 🚀 Features

### 🔐 Authentication & Authorization

* JWT-based authentication
* Role-based access (Patient / Doctor)
* Protected API routes

### 🧾 Medical Records Management

* Centralized storage of patient medical records in MongoDB
* Records fetched strictly based on **valid consent**
* No frontend mock data — MongoDB is the single source of truth

### 🤝 Consent Management

* Patients can **grant access** to specific doctors
* Time-bound consent with expiry
* Backend-enforced consent validation

### 🚨 Emergency Access Override

* One-click emergency trigger
* Temporary (4-hour) access window
* Logged separately as emergency access
* Designed to mirror real hospital emergency workflows

### 📜 Access Logging

* Every access (normal or emergency) is logged
* Logs include actor, patient, access type, and timestamp

---

## 🛠 Tech Stack

### Frontend

* React.js
* Axios
* Modern UI components

### Backend

* Node.js
* Express.js
* JWT Authentication
* RESTful APIs

### Database

* MongoDB
* Mongoose ODM

---

## 📂 Project Structure

```
root/
├── backend/
│   ├── controllers/
│   │   └── consentController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Consent.js
│   │   ├── Record.js
│   │   └── AccessLog.js
│   ├── routes/
│   │   └── consentRoutes.js
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── api/
│   └── package.json
│
└── README.md
```

---

## 🔑 API Endpoints

### Consent APIs

#### Grant Access

```
POST /api/consent/grant
Authorization: Bearer <token>
```

#### Emergency Access

```
POST /api/consent/emergency
Authorization: Bearer <token>
```

---

## 🧠 How Consent Enforcement Works

1. Patient grants consent → stored in `Consent` collection
2. Doctor requests records
3. Backend checks:

   * Valid consent
   * Not expired
4. Only then records are returned
5. Every access is logged in `AccessLog`

> Frontend **never** decides access — backend is the authority.

---

## 🚨 Emergency Flow

1. Emergency button triggered
2. Backend creates emergency consent (4-hour validity)
3. Emergency access logged
4. Doctor can view records during the window
5. Access auto-expires

---

## 🧪 Sample Seed Data

```json
{
  "patientId": "patient123",
  "recordType": "Prescription",
  "source": "Dr. Rao Clinic",
  "date": "2022-05-04"
}
```

---

## ▶️ Getting Started

### 1️⃣ Clone Repository

```bash
git clone <repo-url>
cd project
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🔒 Security Principles Followed

* Least privilege access
* Consent-first design
* Time-bound permissions
* Emergency access auditing
* Zero frontend trust

---

## 📈 Future Enhancements

* MongoDB TTL index for auto-expiring consent
* Doctor dashboard
* Audit log viewer
* Blockchain-backed consent (optional)
* Dockerized deployment

---

## 📜 License

This project is developed for academic and educational purposes.

---

## 👨‍💻 Author

**Vaishakh A**

---

✨ *Built with security, realism, and scalability in mind.*
