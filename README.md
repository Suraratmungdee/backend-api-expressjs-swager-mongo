# Backend Project

A Node.js backend application built with TypeScript.

## Features

- User authentication and authorization
- Country management
- RESTful API endpoints
- Database integration
- Middleware support

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Database (MongoDB/MySQL/PostgreSQL)

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env
# Edit .env with your configuration
```

4. Start the development server
```bash
npm run dev
```

## Project Structure

```
src/
├── app.ts          # Express app configuration
├── server.ts       # Server entry point
├── config/
│   └── db.ts       # Database configuration
├── middlewares/
│   └── auth.ts     # Authentication middleware
├── models/
│   ├── Country.ts  # Country model
│   └── User.ts     # User model
└── routes/
    ├── auth.ts     # Authentication routes
    ├── country.ts  # Country routes
    └── user.ts     # User routes
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID

### Countries
- `GET /api/countries` - Get all countries
- `POST /api/countries` - Create new country

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.