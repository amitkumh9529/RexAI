# REXAI

**REXAI** is a full-stack AI Voice Assistant Builder and Embeddable Widget platform. It enables website owners to sign in, configure a custom AI voice assistant powered by Google Gemini, define voice-driven page navigation routes, and embed the assistant on any website with a single `<script>` tag.

---

## Features

- **Google Authentication:** Seamless sign-in via Firebase Authentication paired with HTTP-only JWT cookie sessions.
- **Assistant Builder:** Customize your assistant's name, business profile, conversational tone (`friendly`, `professional`, `sales`), and visual theme (`dark`, `light`, `glass`, `neon`).
- **Bring Your Own Gemini Key:** Connect your Google Gemini API key with automatic status tracking (`active`, `invalid`, `quota_exceeded`).
- **Voice-Activated Page Navigation:** Map page paths and keywords (e.g., `"pricing"`, `"contact"`) so visitors can navigate your site using voice commands (`"open ..."`, `"go to ..."`, `"show ..."`).
- **One-Line Script Embed:** Deploy a floating voice widget (`assistant.js`) onto any HTML page using the Web Speech API for Speech-to-Text and Text-to-Speech.
- **Plans & Razorpay Billing:**
  - **Free Plan:** Includes 200 AI responses.
  - **Pro Plan:** 90-day unlimited access upgraded via Razorpay checkout with HMAC-SHA256 payment signature verification.

---

## Tech Stack

### Frontend (`Client/`)
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7
- **Auth & HTTP:** Firebase Auth (Google Provider), Axios
- **UI Utilities:** React Icons, React Hot Toast

### Backend (`Server/`)
- **Runtime & Framework:** Node.js (ES Modules) + Express v5
- **Database:** MongoDB + Mongoose
- **AI Engine:** Google Gemini REST API
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) + `cookie-parser`
- **Payments:** Razorpay Node SDK

### Embeddable Widget (`Client/public/`)
- Vanilla JavaScript (`assistant.js`) & CSS (`assistant.css`)
- Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition` & `window.speechSynthesis`)

---

## Project Structure

```text
.
├── Client/
│   ├── public/
│   │   ├── assistant.css        # Styles & themes for the embeddable widget
│   │   └── assistant.js         # Standalone voice widget script
│   ├── src/
│   │   ├── Components/
│   │   │   ├── AssistantPreview.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Billing.jsx
│   │   │   ├── Builder.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Login.jsx
│   │   ├── utils/
│   │   │   └── firebase.js      # Firebase Web SDK configuration
│   │   └── App.jsx
│   ├── .env
│   └── package.json
├── Server/
│   ├── Configs/
│   │   ├── ConnectDB.js
│   │   ├── gemini.js
│   │   ├── razorpay.js
│   │   └── token.js
│   ├── Controllers/
│   │   ├── assistant.controller.js
│   │   ├── auth.controller.js
│   │   ├── billing.controller.js
│   │   └── user.controller.js
│   ├── Middleware/
│   │   └── isAuth.js
│   ├── Models/
│   │   ├── billing.model.js
│   │   └── user.model.js
│   ├── Routes/
│   │   ├── assistant.route.js
│   │   ├── auth.route.js
│   │   ├── billing.route.js
│   │   └── user.route.js
│   ├── .env
│   ├── index.js
│   └── package.json
└── .gitignore
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** database (local or MongoDB Atlas)
- **Firebase** project with **Google Sign-In** enabled
- **Razorpay** account (Key ID & Key Secret)
- **Google AI Studio** Gemini API key (entered in the Assistant Builder UI per user)

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd 5.ShifraAI
```

### 2. Configure Backend (`Server/`)
```bash
cd Server
npm install
```

Create or update `Server/.env`:
```env
PORT=8000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

Start the backend server:
```bash
npm run dev
```

### 3. Configure Frontend (`Client/`)
```bash
cd ../Client
npm install
```

Create or update `Client/.env`:
```env
VITE_FIREBASE_API_KEY=your_firebase_web_api_key
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

> Make sure `Client/src/utils/firebase.js` matches your Firebase Web App configuration (`authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).

Start the frontend development server:
```bash
npm run dev
```

The client runs on `http://localhost:5173` and connects to the backend at `http://localhost:8000`.

---

## Embedding the Assistant

Once you configure your assistant in `/builder`, copy the generated embed snippet and paste it before the closing `</body>` tag of your website:

```html
<body>
  <!-- Your Website Content -->

  <script src="http://localhost:5173/assistant.js" data-user-id="YOUR_USER_ID"></script>
</body>
```

*(For production deployments, update the script `src` and backend API URLs in `Client/src/App.jsx` and `Client/public/assistant.js` to your live domains.)*

---

## API Endpoints

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/google` | Public | Authenticates user via Google details & sets JWT cookie |
| `GET` | `/api/auth/logout` | Public | Clears the authentication cookie |

### User & Configuration (`/api/user`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/user/current-user` | Protected | Returns the currently logged-in user |
| `POST` | `/api/user/save-assistant` | Protected | Saves assistant profile, theme, tone, Gemini key, and navigation pages |

### Public Widget Assistant (`/api/assistant`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/assistant/config/:userId` | Public (`CORS *`) | Fetches public assistant settings (name, business, theme) for the widget |
| `POST` | `/api/assistant/ask` | Public (`CORS *`) | Processes voice queries for navigation commands or Gemini AI responses |

### Billing (`/api/billing`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/billing/order` | Protected | Creates a Razorpay order for the Pro plan |
| `POST` | `/api/billing/verify` | Protected | Verifies Razorpay signature and activates the 90-day Pro plan |

---

## Security Notes
- Never commit `.env` files or Firebase Admin SDK JSON keys (`*firebase-adminsdk*.json`) to version control (already excluded in the root `.gitignore`).
- Gemini API keys stored on user profiles are excluded from public widget config responses (`GET /api/assistant/config/:userId`).
