// src/utils/apiPaths.js

// Base URL for your backend API
export const BASE_URL = "http://localhost:8000";

export const API_PATHS = {
  AUTH: {
    REGISTER: "/api/auth/register", // Signup
    LOGIN: "/api/auth/login", // Authenticate user & get JWT
    GET_PROFILE: "/api/auth/profile", // Get logged-in user profile
  },

  IMAGE: {
    UPLOAD_IMAGE: "/api/auth/upload-image", // Upload profile picture
  },

  AI: {
    GENERATE_QUESTIONS: "/api/ai/generate-questions", // Generate interview questions using Gemini
    GENERATE_EXPLANATION: "/api/ai/generate-explanation", // Generate concept explanation using Gemini
  },

  SESSION: {
    CREATE: "/api/sessions/create", // Create a new interview session
    GET_ALL: "/api/sessions/my-sessions", // Get all sessions of the user
    GET_ONE: (id) => `/api/sessions/${id}`, // Get session by ID
    DELETE: (id) => `/api/sessions/${id}`, // Delete a session
  },

  QUESTION: {
    ADD_TO_SESSION: "/api/questions/add", // Add more questions to a session
    PIN: (id) => `/api/questions/${id}/pin`, // Pin a question
    UPDATE_NOTE: (id) => `/api/questions/${id}/note`, // Add or update note for a question
  },
};