# 💬 Real-Time Chat Application

A full-stack real-time chat application built with React, Node.js, Socket.io, and MongoDB.

## Features ✨

- User authentication (Sign up / Login)
- Real-time messaging with Socket.io
- Create and join chat rooms
- Online user status
- Typing indicators
- User-friendly UI
- Responsive design

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

## Installation

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

The application will be available at `http://localhost:3000`

## Quick Start

1. Clone the repository
2. Follow Installation steps above
3. Open http://localhost:3000
4. Sign up and start chatting!

## Technologies Used

- **Frontend**: React, Vite, Socket.io-client, Axios
- **Backend**: Node.js, Express, Socket.io, MongoDB, Mongoose
- **Authentication**: JWT
- **Styling**: CSS3

## License

MIT
