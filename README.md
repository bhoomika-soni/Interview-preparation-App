# Interview Preparation App 🎤🤖

An **AI-powered mock interview platform** built on the **MERN stack** (MongoDB, Express, React, Node.js). The app helps users practice for job interviews by simulating realistic interview scenarios, generating relevant questions, and providing feedback to improve their performance.

## Features

- **AI-generated interview questions** tailored to a role or topic
- **Mock interview simulations** to practice answering in a realistic setting
- **Feedback on responses** to help identify areas of improvement
- **User authentication** for saving progress and interview history
- **Responsive UI** built with React for a smooth experience across devices

## Tech Stack

**Frontend**
- [React](https://react.dev/) — UI library for building the interface
- [Axios](https://axios-http.com/) — HTTP client for API requests

**Backend**
- [Node.js](https://nodejs.org/) — JavaScript runtime
- [Express](https://expressjs.com/) — Web framework for the REST API
- [MongoDB](https://www.mongodb.com/) — NoSQL database for storing users, questions, and interview data
- [Mongoose](https://mongoosejs.com/) — ODM for MongoDB

**AI Integration**
- AI/LLM API (e.g., OpenAI or similar) for generating interview questions and evaluating responses

## Project Structure

```
Interview-preparation-App/
├── backend/                        # Node/Express backend
│   ├── models/                     # Mongoose schemas
│   ├── routes/                     # API routes
│   ├── controllers/                # Route logic
│   └── package.json
├── frontend/
│   └── interview-prep-app/         # React frontend
│       ├── src/
│       └── package.json
└── README.md
```
> Note: adjust the inner folders (models, routes, controllers, src) if your actual layout differs.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/bhoomika-soni/Interview-preparation-App.git
   cd Interview-preparation-App
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend/interview-prep-app
   npm install
   ```

4. Set up environment variables. Create a `.env` file in the `backend` directory with values like:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=5000
   AI_API_KEY=your_ai_api_key
   JWT_SECRET=your_jwt_secret
   ```

## Usage

1. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

2. Start the frontend (in a separate terminal):
   ```bash
   cd frontend/interview-prep-app
   npm start
   ```

3. Open your browser at `http://localhost:3000` to use the app.

## How It Works

1. The user selects a role, topic, or job description to prepare for.
2. The backend calls an AI service to generate relevant interview questions.
3. The user answers questions through the interface, simulating a real interview.
4. Responses are evaluated, and feedback is provided to help the user improve.
5. Progress and past sessions can be saved for review.

## Requirements

- Node.js 16+
- MongoDB (local instance or MongoDB Atlas)
- An API key for the AI service used for question generation and feedback

---

Built with the MERN stack and AI-powered interview simulation.
