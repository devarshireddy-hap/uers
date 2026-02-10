# UERS – Unified Emergency Response System

A real-time emergency response platform that connects hospitals with incoming emergency cases, featuring location-based assignment, medical report management, and live monitoring.

## Features

- **Hospital Dashboard**: Live monitoring of incoming emergency cases
- **Medical Reports**: Download and view patient medical reports as PDFs
- **Emergency Case Management**: Accept or reject incoming cases
- **Location Tracking**: Real-time patient location (latitude/longitude)
- **CORS-enabled**: Works with multiple frontend clients and mobile apps

## Tech Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML5, Vanilla JavaScript
- **File Management**: Multer for PDF uploads
- **HTTP**: CORS enabled for cross-origin requests

## Project Structure

```
hospital/
├── server.js              # Main Express server
├── package.json           # Project dependencies
├── public/                # Frontend static files
│   ├── hospital.html      # Hospital dashboard
│   ├── patient.html       # Patient interface
│   └── index.html         # Home page
├── uploads/               # Medical reports and files
└── README.md              # This file
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/hospital.git
cd hospital
```

2. Install dependencies:
```bash
npm install
```

## Running the Server

Start the development server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### Emergency Cases
- `GET /api/emergency` - Retrieve incoming emergency cases

### File Uploads
- `POST /upload` - Upload medical reports and documents

### Static Files
- `GET /uploads/:filename` - Download uploaded files

## Usage

### For Hospitals
1. Open `http://localhost:3000` in your browser
2. Navigate to the hospital dashboard
3. Select your hospital from the list
4. Enter your access code
5. View incoming emergency cases
6. Download medical reports
7. Accept or reject cases

## Environment Variables

Create a `.env` file in the root directory (optional):
```
PORT=3000
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub.
