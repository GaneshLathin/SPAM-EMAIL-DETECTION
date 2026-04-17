# Spam Email Detection - Frontend

A modern, AI-powered spam email detection web application built with React + Vite and Flask.

## Features

- 🎯 **Real-time Email Classification** - Instant spam/ham detection
- 📊 **Confidence Scores** - Visual confidence meter with percentages
- 🎨 **Modern UI** - Beautiful gradient design with glassmorphism effects
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🧪 **Example Emails** - Quick testing with pre-loaded examples

## Tech Stack

**Frontend:**
- React 18
- Vite
- Modern CSS with animations

**Backend:**
- Flask
- Scikit-learn (Naive Bayes)
- NLTK for text preprocessing

## Getting Started

### Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

### Installation

1. **Install Python dependencies:**
```bash
pip install flask flask-cors scikit-learn nltk pandas
```

2. **Train the model (if not already trained):**
```bash
cd ..
python model_multinomial.py
```

3. **Install frontend dependencies:**
```bash
npm install
```

### Running the Application

1. **Start the Flask backend (in project root):**
```bash
cd ..
python app.py
```
The API will run on `http://localhost:5000`

2. **Start the React frontend (in a new terminal):**
```bash
npm run dev
```
The app will run on `http://localhost:5173`

3. **Open your browser and visit:**
```
http://localhost:5173
```

## Usage

1. Enter or paste email text into the text area
2. Click "Classify Email" to analyze
3. View the results with confidence score
4. Try example emails for quick testing

## API Endpoints

- `POST /api/classify` - Classify email text
- `GET /api/examples` - Get example emails
- `GET /api/health` - Health check

## Model Performance

- **Accuracy:** ~98.6%
- **Algorithm:** Multinomial Naive Bayes
- **Features:** Bag of Words (BoW)
- **Dataset:** 6,000+ emails (spam + ham)

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx          # Main React component
│   ├── App.css          # Component styles
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
└── README.md           # This file
```

## Screenshots

The application features:
- Clean, modern interface with purple/blue gradients
- Real-time classification with visual feedback
- Confidence score visualization
- Spam/Ham probability breakdown
- Quick-test example emails

## License

MIT

## Author

Built with ❤️ using React, Vite, and Flask
