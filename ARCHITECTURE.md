# CloudWise Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                           USER LAYER                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │    Admin     │  │   Manager    │  │   Engineer   │              │
│  │    User      │  │     User     │  │     User     │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                  │                  │                       │
│         └──────────────────┴──────────────────┘                      │
│                            │                                          │
└────────────────────────────┼──────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      FRONTEND LAYER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    CloudFront CDN                              │  │
│  │              (HTTPS, Global Distribution)                      │  │
│  └───────────────────────────┬───────────────────────────────────┘  │
│                              │                                        │
│  ┌───────────────────────────▼───────────────────────────────────┐  │
│  │                    S3 Static Hosting                           │  │
│  │                                                                 │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │         React Application (SPA)                         │  │  │
│  │  │  • Dashboard    • Optimizations   • Anomalies          │  │  │
│  │  │  • Allocations  • Login           • Dark Mode          │  │  │
│  │  │                                                          │  │  │
│  │  │  Components: Chart.js, TailwindCSS, React Router       │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                        │
└──────────────────────────────┼────────────────────────────────────────┘
                               │ HTTPS/REST
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION LAYER                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                   Amazon Cognito                               │  │
│  │                                                                 │  │
│  │  • User Pool          • JWT Tokens                            │  │
│  │  • App Client         • Password Policy                       │  │
│  │  • Sign Up/Sign In    • Email Verification                    │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                        │
└──────────────────────────────┼────────────────────────────────────────┘
                               │ JWT Token
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        API LAYER                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                   API Gateway (REST)                           │  │
│  │                                                                 │  │
│  │  • Cognito Authorizer    • CORS Enabled                       │  │
│  │  • CloudWatch Logging    • X-Ray Tracing                      │  │
│  │  • Rate Limiting         • Request Validation                 │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                        │
│         ┌────────────────────┼────────────────────┐                  │
│         │                    │                    │                  │
└─────────┼────────────────────┼────────────────────┼──────────────────┘
          ▼                    ▼                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      COMPUTE LAYER                                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │   Lambda     │  │   Lambda     │  │   Lambda     │              │
│  │  GetCosts    │  │GetOptimize   │  │  Anomalies   │              │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘              │
│         │                  │                  │                       │
│  ┌──────────────┐  ┌──────────────┐          │                      │
│  │   Lambda     │  │   Lambda     │          │                      │
│  │  Estimate    │  │ Allocations  │          │                      │
│  └──────┬───────┘  └──────┬───────┘          │                      │
│         │                  │                  │                       │
│         └──────────────────┴──────────────────┘                      │
│                            │                                          │
└────────────────────────────┼──────────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                      │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  DynamoDB    │  │  DynamoDB    │  │  DynamoDB    │              │
│  │ CostsTable   │  │ UsersTable   │  │ AlertsTable  │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────┐                                                    │
│  │  DynamoDB    │                                                    │
│  │Recommend.    │                                                    │
│  └──────────────┘                                                    │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                  EXTERNAL INTEGRATIONS                               │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │     AWS      │  │    Azure     │  │     GCP      │              │
│  │Cost Explorer │  │ Consumption  │  │   Billing    │              │
│  │     API      │  │     API      │  │     API      │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
│                                                                       │
│  ┌──────────────┐  ┌──────────────┐                                 │
│  │    Slack     │  │     Email    │                                 │
│  │   Webhook    │  │   (AWS SES)  │                                 │
│  └──────────────┘  └──────────────┘                                 │
│                                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Cost Retrieval Flow

```
User → CloudFront → React App → API Gateway → Lambda (GetCosts)
                                                    │
                                    ┌───────────────┴───────────────┐
                                    ▼                               ▼
                            AWS Cost Explorer              DynamoDB (Cache)
                            Azure Consumption
                            GCP Billing
                                    │
                                    ▼
                            Normalize & Aggregate
                                    │
                                    ▼
                            Store in DynamoDB
                                    │
                                    ▼
                            Return to Frontend
```

### 2. Anomaly Detection Flow

```
Scheduled Event (CloudWatch) → Lambda (DetectAnomalies)
                                        │
                                        ▼
                                Fetch Historical Data (DynamoDB)
                                        │
                                        ▼
                                Calculate Baseline
                                        │
                                        ▼
                                Detect Deviations > 20%
                                        │
                        ┌───────────────┴───────────────┐
                        ▼                               ▼
                Store Alert (DynamoDB)          Send Notification
                                                (Slack/Email)
```

### 3. Optimization Flow

```
User Request → API Gateway → Lambda (GetOptimizations)
                                        │
                        ┌───────────────┴───────────────┐
                        ▼                               ▼
                Fetch Idle Resources        Fetch Right-Sizing Recs
                (AWS/Azure/GCP)             (AWS Cost Explorer)
                        │                               │
                        └───────────────┬───────────────┘
                                        ▼
                                Calculate Savings
                                        │
                                        ▼
                                Store in DynamoDB
                                        │
                                        ▼
                                Return to Frontend
```

## Component Architecture

### Backend Components

```
backend/
├── functions/              # Lambda handlers
│   ├── get-costs.js       → Fetch multi-cloud costs
│   ├── get-optimizations  → Generate recommendations
│   ├── detect-anomalies   → Find cost spikes
│   ├── cost-estimate      → Estimate infrastructure
│   └── get-allocations    → Tag-based allocation
│
└── utils/                  # Shared utilities
    ├── dynamodb.js        → Database operations
    ├── anomaly-detector   → ML/statistical analysis
    ├── cost-estimator     → Pricing calculations
    ├── notifier           → Slack/Email alerts
    └── providers/         → Cloud provider adapters
        ├── aws-provider
        ├── azure-provider
        └── gcp-provider
```

### Frontend Components

```
frontend/
├── pages/                  # Route components
│   ├── Dashboard          → Overview & charts
│   ├── Optimizations      → Recommendations list
│   ├── Anomalies          → Alert history
│   ├── Allocations        → Cost by tags
│   └── Login              → Authentication
│
├── components/             # Reusable UI
│   ├── Layout             → Navigation & header
│   └── Card               → Container component
│
└── services/               # Business logic
    ├── api.js             → HTTP client
    └── auth.js            → Cognito integration
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Security Layers                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Layer 1: Network                                            │
│  • HTTPS Only (CloudFront)                                   │
│  • WAF Rules (Optional)                                      │
│  • DDoS Protection (CloudFront)                              │
│                                                               │
│  Layer 2: Authentication                                     │
│  • Cognito User Pool                                         │
│  • JWT Tokens (1 hour expiry)                               │
│  • Password Policy (8+ chars, complexity)                   │
│                                                               │
│  Layer 3: Authorization                                      │
│  • API Gateway Authorizer                                    │
│  • Role-Based Access (Admin/Manager/Engineer)               │
│  • Resource-Level Permissions                               │
│                                                               │
│  Layer 4: Data                                               │
│  • DynamoDB Encryption at Rest                              │
│  • Secrets Manager for Credentials                          │
│  • IAM Least Privilege                                      │
│                                                               │
│  Layer 5: Monitoring                                         │
│  • CloudWatch Logs                                           │
│  • X-Ray Tracing                                             │
│  • CloudTrail Audit                                          │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    CI/CD Pipeline                            │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  GitHub Push → GitHub Actions                                │
│                     │                                         │
│         ┌───────────┴───────────┐                           │
│         ▼                       ▼                            │
│    Test Backend           Test Frontend                      │
│    (Jest, ESLint)         (Build)                           │
│         │                       │                            │
│         └───────────┬───────────┘                           │
│                     ▼                                         │
│              CDK Deploy (Infrastructure)                     │
│                     │                                         │
│         ┌───────────┴───────────┐                           │
│         ▼                       ▼                            │
│    Deploy Backend         Deploy Frontend                    │
│    (Lambda)               (S3 + CloudFront)                 │
│         │                       │                            │
│         └───────────┬───────────┘                           │
│                     ▼                                         │
│              Invalidate Cache                                │
│                     │                                         │
│                     ▼                                         │
│              Deployment Complete                             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

## Scalability Design

- **Horizontal Scaling**: Lambda auto-scales based on requests
- **Database**: DynamoDB on-demand capacity
- **CDN**: CloudFront global edge locations
- **API**: API Gateway handles 10,000 RPS
- **Caching**: DynamoDB caches cost data (reduces API calls)

## High Availability

- **Multi-AZ**: DynamoDB replicates across AZs
- **Global**: CloudFront distributes content globally
- **Serverless**: No server management required
- **Auto-Recovery**: Lambda retries on failure

## Cost Optimization

- **Serverless**: Pay only for usage
- **On-Demand**: DynamoDB scales with traffic
- **Caching**: Reduces external API calls
- **Log Retention**: 7 days (configurable)
- **Reserved Capacity**: Optional for predictable workloads
