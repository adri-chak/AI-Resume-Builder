# AI Resume Builder

A full-stack AI-powered resume generator that creates professional resumes dynamically using user skills, education, and experience input.

Built using HTML, CSS, JavaScript, Node.js, Express, and Google Gemini AI.

---

## Features

- AI-generated professional resumes
- Modern dark-themed UI
- Dynamic content generation
- Backend AI integration using Gemini API
- Secure API key handling with `.env`
- Responsive frontend design
- Beginner-friendly full-stack architecture

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Structure |
| CSS | Styling |
| JavaScript | Frontend Logic |
| Node.js | Backend Runtime |
| Express.js | Backend Framework |
| Gemini AI API | AI Resume Generation |

---

## Project Structure

```bash
AI-Resume-Builder/
│
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env
└── README.md
```

---

## Installation & Setup

### 1. Clone Repository

```bash
git clone https://github.com/adri-chak/AI-Resume-Builder
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Create `.env` File

```env
GEMINI_API_KEY=YOUR_API_KEY
```

---

### 4. Start Backend Server

```bash
node server.js
```

Server runs on:

```bash
http://localhost:3000
```

---

### 5. Run Frontend

Open:

```bash
index.html
```

using Live Server in VS Code.

---

## How It Works

1. User enters skills and experience
2. Frontend sends request to Node.js backend
3. Backend communicates with Gemini AI API
4. AI generates a professional resume
5. Resume is displayed dynamically on frontend

---

## Future Improvements

- Resume PDF download
- Multiple resume templates
- ATS optimization
- LinkedIn profile generation
- Real-time editing
- Authentication system
- Cloud deployment

---

## Learning Outcomes

This project helped in learning:

- Full-stack development
- REST API integration
- AI API workflow
- Express server setup
- Environment variable security
- Async JavaScript
- Frontend-backend communication
- Git and GitHub workflow

---

## Author

Adrija Chakraborty

---

## License

This project is open-source and intended for educational purposes.