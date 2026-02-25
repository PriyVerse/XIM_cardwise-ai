## CardWise AI Backend

Simple, hackathon-ready Express + MongoDB backend for CardWise AI.

### Stack

- **Express** for the HTTP server
- **Mongoose** for MongoDB
- **JWT** for auth
- **bcryptjs** for password hashing

### Environment

Create a `.env` file in the project root:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/cardwise-ai
JWT_SECRET=your_jwt_secret_here
PORT=5000
```

### Running

```bash
npm install
npm run dev   # or: npm start
```

Server starts on `http://localhost:5000`.

### Routes

- **POST** `/auth/register`
  - body: `{ "name", "email", "password" }`
  - returns: `{ token, user }`

- **POST** `/auth/login`
  - body: `{ "email", "password" }`
  - returns: `{ token, user }`

- **POST** `/cards` (auth required)
  - body: `{ bankName, cardName, cashbackPercent, category, maxCap, annualFee }`

- **GET** `/cards` (auth required)
  - returns user-specific cards.

- **POST** `/recommend` (auth required)
  - body: `{ amount, category }`
  - logic: `savings = min(amount * cashbackPercent / 100, maxCap)` for each card
  - returns:
    - `{ bestCard, expectedSavings, comparison, explanation }`

- **GET** `/stats` (auth required)
  - uses lightweight JS functions to:
    - calculate average savings per category
    - predict yearly savings (monthly savings * 12 with fallback)
    - suggest most valuable card based on historical savings

Auth header format:

```bash
Authorization: Bearer <token>
```

