# PDF Converter

A full-stack web application to convert images, Word documents, Excel spreadsheets, and PowerPoint presentations to PDF format.

## Features

- **Multi-format Support**: Convert PNG, JPG, GIF, DOCX, XLSX, PPTX to PDF
- **Client-side & Server-side**: Upload files to a Node.js backend for conversion
- **User-friendly Interface**: Clean, responsive React-based UI
- **File Size Limit**: Max 50MB per file
- **Real-time Status**: See conversion progress and download results

## Project Structure

```
pdfConverter/
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx    # Main converter component
│   │   ├── App.css    # Styling
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── backend/           # Node.js + Express backend
    ├── index.js       # Express server
    ├── converter.js   # PDF conversion logic
    ├── package.json
    └── uploads/       # Temporary upload folder
```

## Installation

### Prerequisites
- Node.js 16+ and npm

### Backend Setup

```bash
cd backend
npm install
npm start
```

Server runs on `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Client runs on `http://localhost:5173`

## Development

### Run Backend with Watch Mode
```bash
cd backend
npm run dev
```

### Run Frontend Dev Server
```bash
cd frontend
npm run dev
```

## Supported Formats

| Format | Extension | Status |
|--------|-----------|--------|
| Images | PNG, JPG, GIF, WebP | ✓ Supported |
| Word | DOCX, DOC | ✓ Supported |
| Excel | XLSX, XLS | ✓ Supported |
| PowerPoint | PPTX, PPT | ⚠ Basic Support |

## API Endpoints

### POST `/api/convert`
Converts uploaded file to PDF.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (binary file)

**Response:**
- Success (200): PDF file as binary
- Error (400/500): JSON with error message

**Example:**
```bash
curl -X POST -F "file=@image.png" http://localhost:5000/api/convert -o output.pdf
```

## Dependencies

### Frontend
- React 18
- Vite
- Fetch API

### Backend
- Express.js
- Multer (file upload)
- pdf-lib (PDF generation)
- Sharp (image processing)
- Mammoth (Word document processing)
- ExcelJS (Excel file processing)
- CORS (cross-origin requests)

## Limitations & Future Improvements

- PowerPoint conversion requires LibreOffice for production use
- Single file upload (batch processing can be added)
- No authentication/user accounts
- No file history or conversion logs

## License

MIT
