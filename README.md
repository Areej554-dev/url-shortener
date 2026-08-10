# 🔗 URL Shortener

A simple URL shortener built with **Express.js** and **MongoDB**. Paste a long URL, get back a short link that redirects to the original page.

## Features

- 🔨 REST API to shorten long URLs
- 🎲 Unique short code generation for every URL
- 🗄️ Stores URL mappings in MongoDB
- ↪️ Redirect route — visiting the short URL takes you to the original
- 🖥️ Simple frontend to test it in the browser

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **Short code generation:** shortid
- **Frontend:** HTML, CSS, JavaScript (vanilla)

## Project Structure

```
url-shortener/
├── server.js          # Express server, MongoDB connection, routes
├── public/
│   └── index.html       # Simple frontend
└── package.json
```

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed
- MongoDB running locally, or a [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) connection string

### Installation

1. Clone the repo
   ```bash
   git clone https://github.com/your-username/url-shortener.git
   cd url-shortener
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set your MongoDB connection string in `server.js`
   ```js
   const MONGO_URI = 'mongodb://127.0.0.1:27017/urlshortener';
   ```
   (Replace with your Atlas connection string if you're not running MongoDB locally.)

4. Start the server
   ```bash
   npm start
   ```

5. Open your browser
   ```
   http://localhost:5000
   ```

## API Endpoints

### `POST /shorten`
Creates a short URL from a long one.

**Request body**
```json
{ "originalUrl": "https://www.example.com/some/very/long/path" }
```

**Response**
```json
{
  "originalUrl": "https://www.example.com/some/very/long/path",
  "shortUrl": "http://localhost:5000/AbCd1234"
}
```

### `GET /:shortCode`
Redirects to the original URL associated with the short code.

## How It Works

1. User submits a long URL via the frontend or API.
2. The server generates a unique short code and saves `{ originalUrl, shortCode }` to MongoDB.
3. The server returns the full short URL.
4. Visiting the short URL looks up the code in MongoDB and redirects to the original URL.

## Possible Improvements

- Custom short code aliases
- Link expiration
- Click analytics dashboard
- User accounts to manage personal links

## License

MIT
