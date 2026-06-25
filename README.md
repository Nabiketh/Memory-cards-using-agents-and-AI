# Memory Cards using AI

An AI-powered web application that generates personalized digital memory cards based on user-provided details such as the recipient, relationship, occasion, and special memories. The application uses AI to create heartfelt messages, stores generated cards securely, and allows users to view and download them as PDFs.

---

## Features

* User Authentication (Register/Login)
* JWT-based Secure Authentication
* AI-powered Personalized Card Generation
* Create Cards for Different Occasions
* Save Generated Cards to Database
* View Previously Created Cards
* Download Cards as PDF
* Responsive and Modern User Interface

---

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router
* Axios
* Framer Motion

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcrypt.js
* OpenAI API
* PDFKit

---

## Project Structure

```text
memorycards-ai/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── backend-node/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/Nabiketh/Memory-cards-using-agents-and-AI.git

cd Memory-cards-using-agents-and-AI
```

---

## Backend Setup

Navigate to the backend directory:

```bash
cd backend-node
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

OPENAI_API_KEY=your_openai_api_key
```

Start the backend server:

```bash
npm run dev
```

---

## Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Run the frontend:

```bash
npm run dev
```

---

## Application Workflow

1. Register a new account or log in.
2. Navigate to the Create Card page.
3. Enter:

   * Recipient Name
   * Relationship
   * Occasion
   * Personal Memories
4. AI generates a personalized memory card.
5. Save the generated card.
6. View saved cards from the dashboard.
7. Download cards as PDF.

---

## API Endpoints

### Authentication

```
POST /api/auth/register
POST /api/auth/login
```

### Cards

```
POST /api/cards/generate
GET /api/cards
GET /api/cards/:id
DELETE /api/cards/:id
```

### PDF

```
GET /api/pdf/:id
```

---

## Environment Variables

### Backend

```env
PORT=
MONGODB_URI=
JWT_SECRET=
OPENAI_API_KEY=
```

### Frontend

```env
VITE_API_URL=
```

---

## Future Improvements

* Multi-Agent AI Architecture
* Multiple Card Templates
* Theme & Font Customization
* Image Upload Support
* Email Sharing
* QR Code Sharing
* Card Editing After Generation
* Voice Input
* Multilingual Support
* Dark Mode

---

## Contributors

* Nabiketh Thalari

---

## License

This project is intended for educational and learning purposes.
