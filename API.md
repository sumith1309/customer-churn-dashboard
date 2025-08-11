# Customer Churn Prediction Dashboard - API Documentation

## Overview

The Customer Churn Prediction Dashboard provides a RESTful API for real-time customer churn risk assessment. This API is built with Flask and provides endpoints for predictions, model information, and system health monitoring.

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, the API is open for development purposes. For production deployment, implement proper authentication mechanisms such as:

- JWT tokens
- API keys
- OAuth 2.0
- Basic authentication

## Endpoints

### 1. Health Check

**GET** `/api/health`

Check the health status of the API and dashboard.

#### Response

```json
{
  "status": "healthy",
  "message": "Dashboard is running",
  "timestamp": "2024-08-11T18:00:00Z",
  "version": "1.0.0"
}
```

#### Status Codes

- `200 OK`: Service is healthy
- `503 Service Unavailable`: Service is down or unhealthy

---

### 2. Churn Prediction

**POST** `/api/predict`

Predict churn risk for a customer based on their characteristics.

#### Request Body

```json
{
  "contractType": "Month-to-month",
  "monthlyCharges": 120.0,
  "tenure": 8,
  "techSupport": "No",
  "internetService": "Fiber optic",
  "paymentMethod": "Electronic check"
}
```

#### Field Descriptions

| Field | Type | Required | Description | Valid Values |
|-------|------|----------|-------------|--------------|
| `contractType` | string | Yes | Type of service contract | `"Month-to-month"`, `"One year"`, `"Two year"` |
| `monthlyCharges` | float | Yes | Monthly service charges in USD | `0.0` to `1000.0` |
| `tenure` | integer | Yes | Number of months as customer | `0` to `120` |
| `techSupport` | string | Yes | Technical support availability | `"Yes"`, `"No"` |
| `internetService` | string | Yes | Type of internet service | `"DSL"`, `"Fiber optic"`, `"No"` |
| `paymentMethod` | string | No | Payment method used | `"Bank transfer"`, `"Credit card"`, `"Electronic check"`, `"Mailed check"` |

#### Response

```json
{
  "churn_probability": 0.784,
  "risk_level": "High Risk",
  "risk_description": "Customer shows high likelihood of churning. Immediate intervention recommended.",
  "confidence": 95.0,
  "color": "#e74c3c",
  "recommendations": [
    "Consider offering a discount for longer-term contracts",
    "Implement loyalty rewards program",
    "Offer competitive pricing or bundle deals",
    "Provide premium service benefits",
    "Increase engagement through onboarding programs"
  ],
  "feature_contributions": {
    "contract_type": 0.25,
    "monthly_charges": 0.20,
    "tenure": 0.18,
    "tech_support": 0.15,
    "internet_service": 0.10,
    "payment_method": 0.08
  }
}
```

#### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `churn_probability` | float | Probability of customer churning (0.0 to 1.0) |
| `risk_level` | string | Risk classification: `"Low Risk"`, `"Medium Risk"`, or `"High Risk"` |
| `risk_description` | string | Human-readable description of the risk level |
| `confidence` | float | Model confidence in the prediction (0.0 to 100.0) |
| `color` | string | Hex color code for UI representation |
| `recommendations` | array | List of actionable recommendations |
| `feature_contributions` | object | Contribution of each feature to the prediction |

#### Status Codes

- `200 OK`: Prediction successful
- `400 Bad Request`: Invalid input data
- `422 Unprocessable Entity`: Data validation failed
- `500 Internal Server Error`: Server error or model failure

#### Example Usage

```bash
curl -X POST http://localhost:5000/api/predict \
  -H "Content-Type: application/json" \
  -d '{
    "contractType": "Month-to-month",
    "monthlyCharges": 120,
    "tenure": 8,
    "techSupport": "No",
    "internetService": "Fiber optic"
  }'
```

---

### 3. Feature Importance

**GET** `/api/features`

Get the importance scores for different features used in the churn prediction model.

#### Response

```json
{
  "Contract Type": 0.25,
  "Monthly Charges": 0.18,
  "Tenure": 0.15,
  "Tech Support": 0.12,
  "Internet Service": 0.10,
  "Payment Method": 0.08
}
```

#### Status Codes

- `200 OK`: Feature importance retrieved successfully
- `500 Internal Server Error`: Server error

---

### 4. Model Metrics

**GET** `/api/metrics`

Get the performance metrics of the trained churn prediction model.

#### Response

```json
{
  "accuracy": 0.942,
  "precision": 0.918,
  "recall": 0.895,
  "f1_score": 0.906,
  "auc": 0.953,
  "specificity": 0.961,
  "training_date": "2024-08-11T18:00:00Z",
  "model_version": "1.0.0"
}
```

#### Metric Descriptions

| Metric | Description | Range |
|--------|-------------|-------|
| `accuracy` | Overall prediction accuracy | 0.0 to 1.0 |
| `precision` | True positive rate among predicted positives | 0.0 to 1.0 |
| `recall` | True positive rate among actual positives | 0.0 to 1.0 |
| `f1_score` | Harmonic mean of precision and recall | 0.0 to 1.0 |
| `auc` | Area under the ROC curve | 0.0 to 1.0 |
| `specificity` | True negative rate | 0.0 to 1.0 |

#### Status Codes

- `200 OK`: Metrics retrieved successfully
- `500 Internal Server Error`: Server error

---

### 5. Batch Predictions

**POST** `/api/predict/batch`

Predict churn risk for multiple customers simultaneously.

#### Request Body

```json
{
  "customers": [
    {
      "id": "CUST001",
      "contractType": "Month-to-month",
      "monthlyCharges": 120.0,
      "tenure": 8,
      "techSupport": "No",
      "internetService": "Fiber optic"
    },
    {
      "id": "CUST002",
      "contractType": "Two year",
      "monthlyCharges": 45.0,
      "tenure": 48,
      "techSupport": "Yes",
      "internetService": "DSL"
    }
  ]
}
```

#### Response

```json
{
  "predictions": [
    {
      "customer_id": "CUST001",
      "churn_probability": 0.784,
      "risk_level": "High Risk",
      "confidence": 95.0
    },
    {
      "customer_id": "CUST002",
      "churn_probability": 0.102,
      "risk_level": "Low Risk",
      "confidence": 95.0
    }
  ],
  "summary": {
    "total_customers": 2,
    "high_risk_count": 1,
    "medium_risk_count": 0,
    "low_risk_count": 1,
    "average_churn_probability": 0.443
  }
}
```

---

### 6. Model Information

**GET** `/api/model/info`

Get detailed information about the deployed model.

#### Response

```json
{
  "model_type": "Random Forest",
  "version": "1.0.0",
  "training_date": "2024-08-11T18:00:00Z",
  "features": [
    "Contract_Type_Month-to-month",
    "Contract_Type_One_year",
    "Contract_Type_Two_year",
    "MonthlyCharges",
    "Tenure",
    "TechSupport_Yes",
    "TechSupport_No",
    "InternetService_DSL",
    "InternetService_Fiber_optic",
    "InternetService_No"
  ],
  "hyperparameters": {
    "n_estimators": 100,
    "max_depth": 10,
    "min_samples_split": 2,
    "min_samples_leaf": 1
  },
  "data_info": {
    "training_samples": 5000,
    "feature_count": 14,
    "class_distribution": {
      "retained": 0.735,
      "churned": 0.265
    }
  }
}
```

---

## Error Handling

### Error Response Format

```json
{
  "error": "Error message description",
  "error_code": "ERROR_CODE",
  "timestamp": "2024-08-11T18:00:00Z",
  "details": {
    "field": "Additional error details"
  }
}
```

### Common Error Codes

| Error Code | HTTP Status | Description |
|------------|-------------|-------------|
| `VALIDATION_ERROR` | 400 | Input validation failed |
| `MODEL_ERROR` | 500 | Model prediction failed |
| `SERVICE_UNAVAILABLE` | 503 | Service temporarily unavailable |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |

### Validation Errors

```json
{
  "error": "Validation failed",
  "error_code": "VALIDATION_ERROR",
  "details": {
    "monthlyCharges": "Value must be between 0 and 1000",
    "tenure": "Value must be a positive integer"
  }
}
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production use, consider implementing:

- **Rate Limits**: 100 requests per minute per IP
- **Burst Limits**: 10 requests per second
- **Quota Limits**: 1000 requests per day per API key

---

## Data Validation

### Input Validation Rules

| Field | Validation Rules |
|-------|------------------|
| `contractType` | Must be one of: "Month-to-month", "One year", "Two year" |
| `monthlyCharges` | Must be a positive number between 0.0 and 1000.0 |
| `tenure` | Must be a non-negative integer between 0 and 120 |
| `techSupport` | Must be either "Yes" or "No" |
| `internetService` | Must be one of: "DSL", "Fiber optic", "No" |
| `paymentMethod` | Must be one of: "Bank transfer", "Credit card", "Electronic check", "Mailed check" |

---

## Performance

### Response Times

| Endpoint | Average Response Time | 95th Percentile |
|----------|----------------------|------------------|
| `/health` | < 50ms | < 100ms |
| `/predict` | < 200ms | < 500ms |
| `/features` | < 50ms | < 100ms |
| `/metrics` | < 50ms | < 100ms |
| `/predict/batch` | < 500ms | < 1000ms |

### Throughput

- **Single Predictions**: 100+ requests per second
- **Batch Predictions**: 50+ requests per second
- **Concurrent Users**: 1000+

---

## Monitoring & Logging

### Health Check Endpoints

- `/api/health`: Basic health status
- `/api/health/detailed`: Detailed system health
- `/api/health/ready`: Readiness probe for Kubernetes

### Logging

The API logs the following information:

- Request/response details
- Prediction results
- Error occurrences
- Performance metrics
- Model predictions

### Metrics

Available metrics for monitoring:

- Request count and response times
- Error rates by endpoint
- Model prediction accuracy
- System resource usage
- API usage patterns

---

## SDKs and Libraries

### Python Client

```python
import requests

class ChurnPredictionClient:
    def __init__(self, base_url="http://localhost:5000"):
        self.base_url = base_url
    
    def predict_churn(self, customer_data):
        response = requests.post(
            f"{self.base_url}/api/predict",
            json=customer_data
        )
        return response.json()
    
    def get_model_metrics(self):
        response = requests.get(f"{self.base_url}/api/metrics")
        return response.json()

# Usage
client = ChurnPredictionClient()
prediction = client.predict_churn({
    "contractType": "Month-to-month",
    "monthlyCharges": 120,
    "tenure": 8,
    "techSupport": "No",
    "internetService": "Fiber optic"
})
```

### JavaScript/Node.js Client

```javascript
class ChurnPredictionClient {
    constructor(baseUrl = 'http://localhost:5000') {
        this.baseUrl = baseUrl;
    }
    
    async predictChurn(customerData) {
        const response = await fetch(`${this.baseUrl}/api/predict`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customerData)
        });
        return response.json();
    }
    
    async getModelMetrics() {
        const response = await fetch(`${this.baseUrl}/api/metrics`);
        return response.json();
    }
}

// Usage
const client = new ChurnPredictionClient();
const prediction = await client.predictChurn({
    contractType: 'Month-to-month',
    monthlyCharges: 120,
    tenure: 8,
    techSupport: 'No',
    internetService: 'Fiber optic'
});
```

---

## Testing

### Test Endpoints

Use the following test data for API testing:

```json
{
  "high_risk_customer": {
    "contractType": "Month-to-month",
    "monthlyCharges": 150.0,
    "tenure": 3,
    "techSupport": "No",
    "internetService": "Fiber optic"
  },
  "medium_risk_customer": {
    "contractType": "One year",
    "monthlyCharges": 75.0,
    "tenure": 18,
    "techSupport": "No",
    "internetService": "DSL"
  },
  "low_risk_customer": {
    "contractType": "Two year",
    "monthlyCharges": 45.0,
    "tenure": 60,
    "techSupport": "Yes",
    "internetService": "DSL"
  }
}
```

### Postman Collection

A Postman collection is available for testing all API endpoints. Import the collection file to get started with API testing.

---

## Support

For API support and questions:

- **Documentation**: This API documentation
- **Issues**: GitHub issue tracker
- **Email**: api-support@example.com
- **Slack**: #api-support channel

---

## Versioning

The API follows semantic versioning (SemVer):

- **Major version**: Breaking changes
- **Minor version**: New features, backward compatible
- **Patch version**: Bug fixes, backward compatible

Current version: `1.0.0`

---

## Changelog

### Version 1.0.0 (2024-08-11)

- Initial API release
- Basic churn prediction endpoint
- Model metrics and feature importance endpoints
- Health check endpoint
- Comprehensive error handling
- Input validation
- API documentation 