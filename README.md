# 🚀 Page Pulse

A modern web application that analyzes any public webpage and provides useful SEO, accessibility, and performance insights.

Built as part of the **Digital Heroes Training Task A**.

---

## ✨ Features

- 🌐 Analyze any public website
- ⚡ HTTP Status Code
- ⏱ Response Time
- 📄 Page Title
- 📝 Meta Description
- 🔠 H1 Tag Count
- 🖼 Images Missing Alt Text
- 📚 Word Count
- 📱 Responsive UI
- 🚨 Error Handling
- ⏳ Loading State

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- Axios
- Cheerio

---

## 📁 Folder Structure

page-pulse/
├── backend/
│ ├── src/
│ │ ├── routes/
│ │ ├── services/
│ │ ├── middleware/
│ │ └── utils/
│ ├── server.js
│ ├── package.json
│ └── .env.example
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── services/
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── package.json
│ └── vite.config.js
│
├── README.md
└── .gitignore

---

## 🚀 Installation

### Clone Repository

```bash
git clone <repository-url>
cd page-pulse
```

### Backend

```bash
cd backend

npm install

npm run dev
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

---

## 📡 API Endpoint

### Analyze Website

POST

```
/api/analyze
```

Request Body

```json
{
  "url": "https://github.com"
}
```

Sample Response

```json
{
  "success": true,
  "data": {
    "status": 200,
    "responseTime": 180,
    "title": "GitHub",
    "metaDescription": "...",
    "h1Count": 1,
    "missingAltImages": 2,
    "wordCount": 1350
  }
}
```

---

## 📸 Screenshots

### Home

(Add Screenshot)

### Report

(Add Screenshot)

### Error Handling

(Add Screenshot)

---

## 🌐 Deployment

Frontend:
(Add Vercel Link)

Backend:
(Add Render Link)

---

## 👨‍💻 Author

Shreyansh Kumar
