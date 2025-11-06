# CloudWise API Documentation

Base URL: `https://your-api-gateway-url.execute-api.us-east-1.amazonaws.com/prod`

All endpoints require authentication via Cognito JWT token in the `Authorization` header:
```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### 1. Get Costs

**GET** `/costs`

Retrieve aggregated cost data across cloud providers.

**Query Parameters:**
- `startDate` (optional): ISO date string (default: 30 days ago)
- `endDate` (optional): ISO date string (default: today)
- `provider` (optional): Filter by provider (`aws`, `azure`, `gcp`)
- `granularity` (optional): `DAILY` or `MONTHLY` (default: `DAILY`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "date": "2024-01-01",
      "provider": "AWS",
      "costs": [
        {
          "service": "EC2",
          "amount": 125.50,
          "currency": "USD",
          "usage": 730
        }
      ],
      "totalCost": 125.50
    }
  ],
  "summary": {
    "totalCost": 3750.00,
    "providers": ["AWS", "Azure", "GCP"],
    "dateRange": {
      "start": "2024-01-01T00:00:00.000Z",
      "end": "2024-01-31T00:00:00.000Z"
    }
  }
}
```

---

### 2. Get Optimization Recommendations

**GET** `/optimizations`

Retrieve cost optimization recommendations.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "idle_resource",
      "provider": "aws",
      "resourceId": "i-1234567890abcdef0",
      "resourceType": "EC2",
      "region": "us-east-1",
      "monthlyCost": 73.00,
      "utilizationPercent": 5,
      "recommendation": "Stop or terminate - CPU utilization < 10% for 30 days",
      "potentialSavings": 73.00,
      "priority": "High"
    }
  ],
  "summary": {
    "totalRecommendations": 15,
    "totalPotentialSavings": 450.00,
    "byType": {
      "idle_resource": 8,
      "right_sizing": 7
    }
  }
}
```

---

### 3. Get Anomalies

**GET** `/anomalies`

Retrieve detected cost anomalies.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "date": "2024-01-15",
      "provider": "AWS",
      "actualCost": 250.00,
      "expectedCost": 150.00,
      "deviation": "66.67",
      "severity": "High",
      "message": "Cost spike detected: 66.7% deviation from baseline",
      "timestamp": "2024-01-15T10:30:00.000Z",
      "acknowledged": false
    }
  ],
  "summary": {
    "totalAnomalies": 3,
    "bySeverity": {
      "Critical": 1,
      "High": 1,
      "Medium": 1,
      "Low": 0
    }
  }
}
```

---

### 4. Estimate Cost

**POST** `/estimate`

Estimate infrastructure costs.

**Request Body:**
```json
{
  "provider": "aws",
  "resourceType": "ec2",
  "instanceType": "t3.medium",
  "region": "us-east-1",
  "hoursPerMonth": 730,
  "quantity": 2,
  "compare": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "provider": "aws",
    "resourceType": "ec2",
    "instanceType": "t3.medium",
    "region": "us-east-1",
    "quantity": 2,
    "hoursPerMonth": 730,
    "hourlyCost": 0.0416,
    "estimatedMonthlyCost": 60.74,
    "currency": "USD",
    "breakdown": {
      "compute": 60.74,
      "storage": 0,
      "network": 0
    }
  }
}
```

**With `compare: true`:**
```json
{
  "success": true,
  "data": [
    {
      "provider": "gcp",
      "estimatedMonthlyCost": 49.06
    },
    {
      "provider": "aws",
      "estimatedMonthlyCost": 60.74
    },
    {
      "provider": "azure",
      "estimatedMonthlyCost": 70.08
    }
  ],
  "recommendation": {
    "provider": "gcp",
    "estimatedMonthlyCost": 49.06
  }
}
```

---

### 5. Get Cost Allocations

**GET** `/allocations`

Retrieve cost allocation by tags.

**Query Parameters:**
- `tagKey` (optional): Tag key to group by (default: `Project`)
- `startDate` (optional): ISO date string
- `endDate` (optional): ISO date string

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "tagValue": "ProjectA",
      "totalCost": 1250.00,
      "breakdown": [
        {
          "date": "2024-01-01",
          "amount": 42.50
        }
      ]
    }
  ],
  "summary": {
    "tagKey": "Project",
    "totalAllocations": 5,
    "totalCost": 3750.00,
    "dateRange": {
      "start": "2024-01-01T00:00:00.000Z",
      "end": "2024-01-31T00:00:00.000Z"
    }
  }
}
```

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

**Common HTTP Status Codes:**
- `200`: Success
- `400`: Bad Request (missing or invalid parameters)
- `401`: Unauthorized (invalid or missing token)
- `403`: Forbidden (insufficient permissions)
- `500`: Internal Server Error

---

## Authentication

### Login Flow

1. User signs in via Cognito using username/password
2. Cognito returns JWT tokens (ID token, Access token)
3. Frontend stores tokens in localStorage
4. All API requests include ID token in Authorization header

### Token Refresh

Tokens expire after 1 hour. Implement token refresh logic using the Cognito refresh token.

---

## Rate Limits

- 1000 requests per minute per user
- 10,000 requests per hour per account

---

## CLI Usage Example

```bash
# Get costs
curl -X GET "https://api-url/prod/costs?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Estimate cost
curl -X POST "https://api-url/prod/estimate" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "provider": "aws",
    "resourceType": "ec2",
    "instanceType": "t3.medium",
    "region": "us-east-1",
    "hoursPerMonth": 730
  }'
```

---

## Postman Collection

Import the following into Postman:

```json
{
  "info": {
    "name": "CloudWise API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get Costs",
      "request": {
        "method": "GET",
        "header": [
          {
            "key": "Authorization",
            "value": "Bearer {{token}}"
          }
        ],
        "url": {
          "raw": "{{baseUrl}}/costs",
          "host": ["{{baseUrl}}"],
          "path": ["costs"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "https://your-api-gateway-url.execute-api.us-east-1.amazonaws.com/prod"
    },
    {
      "key": "token",
      "value": "your-jwt-token"
    }
  ]
}
```
