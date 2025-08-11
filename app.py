#!/usr/bin/env python3
"""
Flask Web Application for Customer Churn Prediction Dashboard
This provides a local server to test the dashboard and API endpoints.
"""

from flask import Flask, render_template, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import sys
from model_integration import ChurnPredictionModel
import json

app = Flask(__name__)
CORS(app)

# Initialize the churn prediction model
model = ChurnPredictionModel()

@app.route('/')
def index():
    """Serve the main dashboard HTML."""
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    """Serve static files (JS, CSS, etc.)."""
    return send_from_directory('.', filename)

@app.route('/api/predict', methods=['POST'])
def predict_churn():
    """API endpoint for churn prediction."""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Extract customer data from request
        customer_data = {
            'contract_type': data.get('contractType', 'Month-to-month'),
            'monthly_charges': float(data.get('monthlyCharges', 0)),
            'tenure': int(data.get('tenure', 0)),
            'tech_support': data.get('techSupport', 'No'),
            'internet_service': data.get('internetService', 'No'),
            'payment_method': data.get('paymentMethod', 'Electronic check')
        }
        
        # Make prediction
        result = model.predict_churn(customer_data)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/features', methods=['GET'])
def get_feature_importance():
    """API endpoint for feature importance."""
    try:
        importance = model.get_feature_importance()
        return jsonify(importance)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/metrics', methods=['GET'])
def get_model_metrics():
    """API endpoint for model performance metrics."""
    try:
        metrics = model.get_model_metrics()
        return jsonify(metrics)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint."""
    return jsonify({'status': 'healthy', 'message': 'Dashboard is running'})

@app.route('/test')
def test_page():
    """Test page to verify the server is working."""
    return """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Dashboard Test</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .success { color: green; }
            .info { color: blue; }
        </style>
    </head>
    <body>
        <h1>Customer Churn Dashboard - Server Test</h1>
        <p class="success">✅ Server is running successfully!</p>
        <p class="info">🌐 Dashboard URL: <a href="/">http://localhost:5000/</a></p>
        <p class="info">🔗 API Health Check: <a href="/api/health">http://localhost:5000/api/health</a></p>
        <p class="info">📊 Feature Importance: <a href="/api/features">http://localhost:5000/api/features</a></p>
        <p class="info">📈 Model Metrics: <a href="/api/metrics">http://localhost:5000/api/metrics</a></p>
        
        <h2>Test Prediction API</h2>
        <p>You can test the prediction API using curl or Postman:</p>
        <pre>
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "contractType": "Month-to-month",
    "monthlyCharges": 120,
    "tenure": 8,
    "techSupport": "No",
    "internetService": "Fiber optic"
  }'
        </pre>
        
        <h2>Next Steps</h2>
        <ol>
            <li>Open the main dashboard: <a href="/">http://localhost:5000/</a></li>
            <li>Test the prediction form in the sidebar</li>
            <li>Navigate through different tabs to explore analytics</li>
            <li>Check the browser console for any JavaScript errors</li>
        </ol>
    </body>
    </html>
    """

if __name__ == '__main__':
    print("🚀 Starting Customer Churn Prediction Dashboard Server...")
    print("=" * 60)
    print("📊 Dashboard URL: http://localhost:5000/")
    print("🔗 Test Page: http://localhost:5000/test")
    print("🌐 API Base URL: http://localhost:5000/api/")
    print("=" * 60)
    print("Press Ctrl+C to stop the server")
    print()
    
    # Run the Flask app
    app.run(host='0.0.0.0', port=5000, debug=True) 