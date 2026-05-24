# pinterest-backend

Express + MongoDB backend API for PinSphere, a Pinterest-inspired visual discovery app.

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- JWT authentication
- Multer uploads
- express-validator
- Helmet, CORS, Morgan, rate limiting

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Default API health URL: `http://localhost:5000/api/v1/health`

## Environment

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/pinsphere
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
MAX_FILE_SIZE=5242880
```

## Scripts

- `npm run dev` - start the API with nodemon
- `npm start` - start the API with Node
- `npm run seed` - seed the database
