# Library Management System – Frontend

## Project Overview

The Library Management System frontend is a web application developed to provide users with an interface for accessing and managing library resources.

It allows users to browse books, search the catalogue, manage a reading list, register, log in and access library space booking features.

This frontend is part of an individual capstone project for the Power Learn Project Africa Full Stack Software Development programme.

## Technology Stack

- React
- JavaScript
- Vite
- Tailwind CSS
- Axios
- React Router
- Context API

## Features Implemented

- Book catalogue interface.
- Book search and genre filtering.
- Book details pages.
- Reading list management.
- Reading list persistence using localStorage.
- User registration and login pages.
- Authentication state management.
- Protected routes.
- Library space booking interface.
- API integration using Axios.

Some frontend and backend integrations are still undergoing testing and improvement.

## Project Structure

```text
client/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── lib/
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- A running Library Management System backend API

### Installation

Clone the frontend repository:

```bash
git clone https://github.com/graceMawia/library-client3.git
```

Navigate to the React application directory:

```bash
cd library-client3/client
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Create a `.env` file inside the `client` directory.

Add the backend API URL:

```env
VITE_API_URL=https://your-backend-api-url
```

Replace the example URL with your actual backend API address.

Do not commit private credentials or secrets.

## Running the Application

Start the development server:

```bash
npm run dev
```

Vite will provide a local development URL.

## Building for Production

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The production files are generated in the `dist` directory.

## Backend Integration

The frontend communicates with the NestJS backend API using Axios.

The backend provides services for:

- Book catalogue retrieval.
- Genre retrieval.
- User registration and login.
- Borrow requests.
- Library space bookings.

The backend repository is:

https://github.com/graceMawia/library-management-system

## Testing

The production build can be checked using:

```bash
npm run build
```

Frontend integration and functionality should also be verified against the running backend API.

## Project Purpose and SDG Alignment

This project supports United Nations Sustainable Development Goal 4: Quality Education by providing a digital interface for accessing and managing library learning resources.

## Deployment Status

The frontend has been developed and built successfully in the GitHub Codespaces environment.

Permanent production deployment and complete frontend-backend integration verification are pending.

## Future Improvements

- Complete frontend and backend integration.
- Improve responsive design and accessibility.
- Complete and verify all booking and borrowing workflows.
- Add book reviews and star ratings.
- Improve user experience and error handling.

## Author

Developed individually as part of the Power Learn Project Africa Full Stack Software Development capstone project.

## License

Developed for educational purposes.
