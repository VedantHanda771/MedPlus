# MedPlus Backend

This is the backend service for the MedPlus healthcare platform, built with Node.js, TypeScript, Express.js, and MySQL.

## Features

- User authentication with JWT
- Phone number verification using Twilio
- Doctor and patient management
- Appointment scheduling
- Payment integration with Razorpay
- Newsletter subscription with email notifications
- Admin dashboard with user management
- RESTful API endpoints

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=medplus_db
DB_USER=root
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=24h

# Twilio Configuration
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_specific_password

# Razorpay Configuration
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd medplus-backend
```

2. Install dependencies:

```bash
npm install
```

3. Create the MySQL database:

```sql
CREATE DATABASE medplus_db;
```

4. Build the TypeScript code:

```bash
npm run build
```

## Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm run build
npm start
```

## API Documentation

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/verify-phone` - Verify phone number
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Doctor Endpoints

- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor by ID
- `PATCH /api/doctors/profile` - Update doctor profile
- `GET /api/doctors/appointments` - Get doctor's appointments

### Appointment Endpoints

- `POST /api/appointments` - Create appointment
- `GET /api/appointments` - Get user's appointments
- `GET /api/appointments/:id` - Get appointment by ID
- `PATCH /api/appointments/:id/status` - Update appointment status
- `POST /api/appointments/:id/payment` - Initialize payment
- `POST /api/appointments/payment/webhook` - Handle payment webhook

### Subscriber Endpoints

- `POST /api/subscribers` - Subscribe to newsletter

### Admin Endpoints

- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create new user
- `PATCH /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/stats` - Get system statistics

## Error Handling

The API uses a consistent error response format:

```json
{
  "status": "error",
  "message": "Error message"
}
```

## Security

- All passwords are hashed using bcrypt
- JWT tokens are used for authentication
- Phone numbers are verified using Twilio
- Input validation using express-validator
- CORS enabled
- Rate limiting (to be implemented)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License.
