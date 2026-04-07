# IT/IS Command Board - AWS Deployment Guide

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLOUDFRONT CDN                               │
│                    (Global Edge Caching)                             │
└─────────────────────┬───────────────────────────────────────────────┘
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
┌───────────────┐           ┌───────────────┐
│   S3 BUCKET   │           │  API GATEWAY  │
│  (Frontend)   │           │   (HTTP API)  │
└───────────────┘           └───────┬───────┘
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
             ┌──────────┐    ┌──────────┐    ┌──────────┐
             │ STORAGE  │    │   JIRA   │    │ CALENDAR │
             │ LAMBDA   │    │ LAMBDA   │    │ LAMBDA   │
             └────┬─────┘    └────┬─────┘    └────┬─────┘
                  │               │               │
                  ▼               ▼               ▼
             ┌──────────┐    ┌──────────┐    ┌──────────┐
             │ DYNAMODB │    │ SECRETS  │    │ SECRETS  │
             │  TABLE   │    │ MANAGER  │    │ MANAGER  │
             └──────────┘    └──────────┘    └──────────┘
                                    │               │
                                    ▼               ▼
                               Jira Cloud    Google Calendar

                    ┌───────────────────────────────┐
                    │       CLOUDWATCH ALARMS       │
                    │              ↓                │
                    │         SNS TOPIC             │
                    │              ↓                │
                    │       EMAIL ALERTS            │
                    └───────────────────────────────┘
```

## Quick Deploy

```bash
cd aws/
chmod +x deploy.sh
./deploy.sh prod
```

The script will:
1. Validate prerequisites (AWS CLI, npm, credentials)
2. Deploy CloudFormation infrastructure
3. Build the React application
4. Upload to S3
5. Invalidate CloudFront cache
6. Display next steps for secret configuration

## Components Deployed

| Resource | Purpose | Cost (Monthly Est.) |
|----------|---------|---------------------|
| S3 Bucket | Frontend hosting | < $0.01 |
| CloudFront | Global CDN | $4-5 |
| DynamoDB | Data storage | < $1 |
| Lambda (4 functions) | API backend | < $0.50 |
| API Gateway | HTTP routing | < $0.10 |
| Secrets Manager | Credentials | $0.80 |
| CloudWatch Logs | Monitoring | $0.50 |
| CloudWatch Alarms | Alerting | $0.50 |
| SNS Topic | Notifications | < $0.01 |

**Total: ~$7-10/month**

## Logging & Monitoring

### Log Groups

All logs are retained for 30 days (configurable). Logs use structured JSON format for easy querying.

| Log Group | Purpose |
|-----------|---------|
| `/aws/lambda/itis-command-board-storage-{env}` | Data storage operations |
| `/aws/lambda/itis-command-board-jira-{env}` | Jira integration |
| `/aws/lambda/itis-command-board-calendar-{env}` | Google Calendar sync |
| `/aws/apigateway/itis-command-board-{env}` | API access logs |

### Log Format

```json
{
  "timestamp": "2026-03-23T14:30:00.000Z",
  "level": "INFO|WARN|ERROR",
  "service": "storage-api|jira-api|calendar-api",
  "environment": "prod",
  "message": "Request received",
  "requestId": "abc123",
  ...additional context
}
```

### Searching Logs

```bash
# Find errors in last hour
aws logs filter-log-events \
  --log-group-name /aws/lambda/itis-command-board-storage-prod \
  --start-time $(date -d '1 hour ago' +%s000) \
  --filter-pattern "ERROR"

# Find specific request
aws logs filter-log-events \
  --log-group-name /aws/lambda/itis-command-board-storage-prod \
  --filter-pattern "requestId abc123"
```

## Alerting System

### Alarms Configured

| Alarm | Condition | Meaning |
|-------|-----------|---------|
| `itis-storage-errors-{env}` | Any Lambda error | Storage API failed |
| `itis-jira-errors-{env}` | Any Lambda error | Jira integration failed |
| `itis-calendar-errors-{env}` | Any Lambda error | Calendar sync failed |
| `itis-api-5xx-{env}` | 5+ 5xx errors in 5 min | API returning errors |
| `itis-dynamodb-throttle-{env}` | Any throttling | DynamoDB capacity issue |

### Alert Email Format

```
══════════════════════════════════════════════════════════════
IT/IS COMMAND BOARD ALERT
══════════════════════════════════════════════════════════════

SEVERITY: ERROR
TIME: 2026-03-23T14:30:00.000Z
ENVIRONMENT: prod
COMPONENT: Storage API

ISSUE: Storage API Error

DETAILS:
Request: PUT itis-oncall
Error: ValidationException: Item size exceeds limit
Stack: ...

══════════════════════════════════════════════════════════════
WHERE TO LOOK:
• CloudWatch Logs: /aws/lambda/itis-command-board-storage-prod
• DynamoDB Console: Table itis-command-board-prod

IMMEDIATE ACTIONS:
1. Check CloudWatch Logs for full stack trace
2. Verify DynamoDB table is accessible
3. Check IAM role permissions
══════════════════════════════════════════════════════════════
```

## Single Points of Failure Analysis

| Component | SPOF Risk | Mitigation |
|-----------|-----------|------------|
| DynamoDB | **None** | Multi-AZ, auto-scaling, on-demand |
| Lambda | **None** | Multi-AZ, auto-scaling |
| S3 | **None** | 11 9's durability, replicated |
| CloudFront | **None** | Global edge network |
| API Gateway | **None** | Regional, auto-scaling |
| Jira Cloud | **External** | App works without it, alerts on failure |
| Google Calendar | **External** | App works without it, alerts on failure |

**Key insight:** The application continues to function even if external services (Jira, Google) fail. Alerts notify admins immediately, but users can still manage incidents and schedules.

## Secret Configuration

### Jira API Token

1. Generate token at: https://id.atlassian.com/manage-profile/security/api-tokens
2. Update secret:

```bash
aws secretsmanager put-secret-value \
  --secret-id itis-command-board/prod/jira \
  --secret-string '{
    "email": "service-account@polywood.com",
    "apiToken": "YOUR_JIRA_API_TOKEN"
  }'
```

### Google Calendar (Optional)

1. Create service account in Google Cloud Console
2. Enable Calendar API
3. Download JSON key
4. Share target calendar with service account email
5. Update secret:

```bash
aws secretsmanager put-secret-value \
  --secret-id itis-command-board/prod/google-calendar \
  --secret-string "$(cat service-account-key.json)"
```

## Troubleshooting

### Jira Integration Not Working

**Symptoms:** Jira create/update fails, alert email received

**Check:**
1. CloudWatch Logs for exact error
2. Is API token valid? (Tokens expire if not used for 1 year)
3. Does service account have project access?
4. Is Jira Cloud up? https://status.atlassian.com

**Fix:**
```bash
# Generate new token and update secret
aws secretsmanager put-secret-value \
  --secret-id itis-command-board/prod/jira \
  --secret-string '{"email":"...","apiToken":"NEW_TOKEN"}'
```

### Calendar Sync Not Working

**Symptoms:** On-call/IC changes not appearing in calendar

**Check:**
1. Is GoogleCalendarId parameter set?
2. CloudWatch Logs for OAuth errors
3. Is service account key valid?
4. Is calendar shared with service account?

### Application Not Loading

**Symptoms:** Blank page, 403 errors

**Check:**
1. Is CloudFront cache stale? Run invalidation
2. Check S3 bucket has files
3. Check CloudFront Origin Access Identity

**Fix:**
```bash
# Invalidate cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

### Data Not Saving

**Symptoms:** Changes don't persist, 500 errors

**Check:**
1. CloudWatch Logs for DynamoDB errors
2. Is table accessible?
3. IAM permissions correct?

## Updating the Application

```bash
# From project root
cd aws/
./deploy.sh prod
```

The script handles:
- Building the frontend with production settings
- Uploading to S3
- Invalidating CloudFront cache

No infrastructure changes unless CloudFormation template is modified.

## Cost Optimization

Current architecture is already optimized for low traffic (< 1000 users):

- **DynamoDB**: On-demand pricing (no provisioned capacity waste)
- **Lambda**: Pay-per-invocation (no idle costs)
- **CloudFront**: PriceClass_100 (US/EU only, cheapest)
- **Logs**: 30-day retention (adjustable)

For higher traffic, consider:
- DynamoDB provisioned capacity with auto-scaling
- CloudFront PriceClass_200 for better global coverage
- Reserved Lambda concurrency for consistent performance

## Security Checklist

- [ ] Jira API token uses dedicated service account
- [ ] Google service account has minimal permissions
- [ ] Alert email goes to monitored inbox
- [ ] S3 bucket blocks public access
- [ ] CloudFront uses HTTPS only
- [ ] Secrets rotated annually
