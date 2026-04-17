from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# Load the trained model and vectorizer
MODEL_PATH = 'model_multinomial.pkl'
VECTORIZER_PATH = 'vectorizer_bow.pkl'

model = None
vectorizer = None

def load_model():
    """Load the trained model and vectorizer"""
    global model, vectorizer
    
    if os.path.exists(MODEL_PATH) and os.path.exists(VECTORIZER_PATH):
        model = joblib.load(MODEL_PATH)
        vectorizer = joblib.load(VECTORIZER_PATH)
        print("✓ Model and vectorizer loaded successfully!")
        return True
    else:
        print("✗ Model files not found. Please train the model first.")
        return False

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None
    })

@app.route('/api/classify', methods=['POST'])
def classify_email():
    """Classify email as spam or ham"""
    try:
        # Get email text from request
        data = request.get_json()
        email_text = data.get('email', '')
        
        if not email_text:
            return jsonify({
                'error': 'Email text is required'
            }), 400
        
        # Check if model is loaded
        if model is None or vectorizer is None:
            return jsonify({
                'error': 'Model not loaded. Please train the model first.'
            }), 500
        
        # Transform the email text
        email_vectorized = vectorizer.transform([email_text])
        
        # Make prediction
        prediction_num = model.predict(email_vectorized)[0]
        prediction = 'spam' if prediction_num == 1 else 'ham'
        
        # Get probability scores
        probabilities = model.predict_proba(email_vectorized)[0]
        
        # Determine confidence (probability of predicted class)
        if prediction == 'spam':
            confidence = probabilities[1]  # Probability of spam
            message = "This email is classified as SPAM"
            action = "Moved to Spam Folder"
        else:
            confidence = probabilities[0]  # Probability of ham
            message = "This email is classified as HAM (Legitimate)"
            action = "Delivered to Inbox"
        
        return jsonify({
            'prediction': prediction,
            'confidence': float(confidence),
            'message': message,
            'action': action,
            'probabilities': {
                'ham': float(probabilities[0]),
                'spam': float(probabilities[1])
            }
        })
    
    except Exception as e:
        return jsonify({
            'error': str(e)
        }), 500

@app.route('/api/metrics', methods=['GET'])
def get_metrics():
    """Get model evaluation metrics"""
    try:
        # Load test data and calculate metrics
        from preprocessing import load_data, preprocess_text
        from sklearn.model_selection import train_test_split
        from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
        
        dataset_path = 'dataset/sms.tsv'
        df = load_data(dataset_path)
        df['processed_text'] = df['text'].apply(preprocess_text)
        
        # Prepare test data
        X = vectorizer.transform(df['processed_text'])
        y = df['label_num']
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Make predictions
        y_pred = model.predict(X_test)
        
        # Calculate metrics
        metrics = {
            'accuracy': float(accuracy_score(y_test, y_pred)),
            'precision': float(precision_score(y_test, y_pred)),
            'recall': float(recall_score(y_test, y_pred)),
            'f1_score': float(f1_score(y_test, y_pred)),
            'total_samples': int(len(df)),
            'spam_count': int(df['label_num'].sum()),
            'ham_count': int(len(df) - df['label_num'].sum()),
            'test_samples': int(len(y_test))
        }
        
        return jsonify(metrics)
    
    except Exception as e:
        return jsonify({
            'error': str(e)
        }), 500

@app.route('/api/examples', methods=['GET'])
def get_examples():
    """Get example emails for testing"""
    examples = {
        'spam': [
            "Congratulations! You've won a FREE iPhone 15 Pro Max! Claim your prize now by clicking here!",
            "URGENT: Your account has been compromised! Click here immediately to verify your identity.",
            "Make $5000/week working from home! No experience needed! Join now!",
            "Your Netflix subscription has expired. Update payment information within 24 hours."
        ],
        'ham': [
            "Hey, are we still on for coffee tomorrow at 3pm? Let me know if you need to reschedule.",
            "Your Amazon order #123-4567890 has been shipped and will arrive on Thursday.",
            "Meeting reminder: Team standup tomorrow at 10am in Conference Room B.",
            "Thanks for your email. I'll review the documents and get back to you by end of week."
        ]
    }
    return jsonify(examples)

if __name__ == '__main__':
    print("=" * 60)
    print("SPAM EMAIL DETECTION API")
    print("=" * 60)
    
    # Load model on startup
    if load_model():
        print("\n🚀 Starting Flask server...")
        print("📡 API available at: http://localhost:5000")
        print("🔗 Endpoints:")
        print("   - POST /api/classify - Classify email")
        print("   - GET  /api/examples - Get example emails")
        print("   - GET  /api/health   - Health check")
        print("\n" + "=" * 60)
        app.run(debug=True, port=5000)
    else:
        print("\n⚠️  Please train the model first by running:")
        print("   python model_multinomial.py")
