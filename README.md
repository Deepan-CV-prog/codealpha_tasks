
# LinkLite – URL Shortener

LinkLite is a full-stack URL shortening application that converts long URLs into short, shareable links. It also allows users to manage shortened URLs and track link clicks through an analytics dashboard.

## Features

- Shorten long URLs into unique short links.
- Redirect users to the original destination.
- Track the number of clicks for each URL.
- View all created URLs in a dashboard.
- Copy shortened URLs easily.
- Delete shortened URLs.
- View analytics and link performance.
- Responsive user interface.

## Technology Stack

### Frontend
- React.js
- Vite
- React Router
- Axios
- Lucide React
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Nanoid

## Project Structure

```text
CodeAlpha_URL_Shortener/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd CodeAlpha_URL_Shortener
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a reference.

Configure your environment variables:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start the backend using the start script configured in `backend/package.json`.

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Open the application

Frontend: http://localhost:5173

Backend: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/urls/shorten | Create a short URL |
| GET | /api/urls | Get all URLs |
| GET | /api/urls/:code | Get URL details by code |
| DELETE | /api/urls/:code | Delete a URL |
| GET | /:code | Redirect to original URL |

## Database

MongoDB Atlas is used to store shortened URLs, including:

- Original URL
- Short code
- Click count
- Creation timestamp

## Author

Developed as part of the CodeAlpha Internship Program.

## License

This project is developed for educational and internship purposes.
```
