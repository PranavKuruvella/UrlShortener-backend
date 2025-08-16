# URL Shortener Backend

A Node.js/Express backend for creating and managing shortened URLs.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory with:
```
MONGO_URI=mongodb://localhost:27017/urlshortener
PORT=3000
```

3. Start the development server:
```bash
npm run dev
```

## API Endpoints

### Create Short URL
- **POST** `/api/create`
- **Body**: `{ "url": "https://example.com" }`
- **Response**: 
```json
{
  "shortUrl": "abc1234",
  "fullUrl": "https://example.com",
  "message": "Short URL created successfully"
}
```

### Redirect Short URL
- **GET** `/:shortUrl`
- **Response**: Redirects to the original URL

### Get URL Statistics
- **GET** `/api/stats/:shortUrl`
- **Response**:
```json
{
  "shortUrl": "abc1234",
  "fullUrl": "https://example.com",
  "clicks": 5,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Features

- ✅ URL validation
- ✅ Click tracking
- ✅ Error handling
- ✅ CORS enabled for frontend integration
- ✅ MongoDB integration with Mongoose
- ✅ Unique short URL generation with nanoid
