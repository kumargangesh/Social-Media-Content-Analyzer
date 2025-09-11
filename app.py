from flask import Flask, request, jsonify
from flask_cors import CORS
from textblob import TextBlob
from langdetect import detect
import pytesseract
from PIL import Image
import fitz 
import re
from collections import Counter
from nltk.corpus import stopwords

app = Flask(__name__)
CORS(app)

import nltk
nltk.download('stopwords')

pytesseract.pytesseract.tesseract_cmd = r'C:\\Program Files\\Tesseract-OCR\\tesseract.exe'

def extract_text(file):
    filename = file.filename.lower()
    if filename.endswith('.pdf'):
        doc = fitz.open(stream=file.read(), filetype="pdf")
        return "\n".join([page.get_text() for page in doc])
    elif filename.endswith(('.png', '.jpg', '.jpeg')):
        image = Image.open(file.stream)
        return pytesseract.image_to_string(image)
    else:
        return None

def analyze_text(text):
    blob = TextBlob(text)
    sentiment = blob.sentiment.polarity
    sentiment_label = "positive" if sentiment > 0.1 else "negative" if sentiment < -0.1 else "neutral"
    hashtags = re.findall(r"#\w+", text)
    mentions = re.findall(r"@\w+", text)
    words = re.findall(r"\b\w+\b", text.lower())
    # stopwords = set(blob.words.stopwords)
    stop_words = set(stopwords.words('english'))
    keywords = [w for w in words if w not in stop_words]
    keyword_freq = Counter(keywords).most_common(5)
    try:
        language = detect(text)
    except:
        language = "unknown"

    suggestions = []
    if sentiment_label == "negative":
        suggestions.append("Consider using more positive language or emojis.")
    if not hashtags:
        suggestions.append("Add relevant hashtags to improve discoverability.")
    if not mentions:
        suggestions.append("Tag collaborators or brands to boost engagement.")
    if len(text) < 100:
        suggestions.append("Longer posts often perform better—consider elaborating.")
    if language != "en":
        suggestions.append("Try posting in English for broader reach.")

    return {
        "sentiment": sentiment_label,
        "hashtags": hashtags,
        "mentions": mentions,
        "top_keywords": keyword_freq,
        "language": language,
        "suggestions": suggestions
    }

@app.route('/analyze', methods=['POST'])
def analyze():
    file = request.files.get('file')
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    text = extract_text(file)
    if not text:
        return jsonify({"error": "Unsupported file type"}), 400

    result = analyze_text(text)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
