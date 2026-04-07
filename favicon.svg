#!/bin/bash
#
# IT/IS Command Board - AWS Deployment Script
# ============================================
# One-command deployment to AWS
#
# Usage: ./deploy.sh [environment]
#   environment: dev | staging | prod (default: prod)
#

set -e

ENV="${1:-prod}"
STACK_NAME="itis-command-board-${ENV}"
REGION="${AWS_REGION:-us-east-1}"

echo "══════════════════════════════════════════════════════════════"
echo "  IT/IS COMMAND BOARD - AWS DEPLOYMENT"
echo "══════════════════════════════════════════════════════════════"
echo ""
echo "  Environment: ${ENV}"
echo "  Stack Name:  ${STACK_NAME}"
echo "  Region:      ${REGION}"
echo ""
echo "══════════════════════════════════════════════════════════════"

# Check prerequisites
echo ""
echo "▶ Checking prerequisites..."

if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI not found. Install from: https://aws.amazon.com/cli/"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Install Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✓ AWS CLI found"
echo "✓ npm found"

# Check AWS credentials
if ! aws sts get-caller-identity &> /dev/null; then
    echo "❌ AWS credentials not configured. Run: aws configure"
    exit 1
fi

ACCOUNT_ID=$(aws sts get-caller-identity --query Account --output text)
echo "✓ AWS Account: ${ACCOUNT_ID}"

# Get parameters
echo ""
echo "▶ Configuration..."
read -p "  Alert email address [it-alerts@polywood.com]: " ALERT_EMAIL
ALERT_EMAIL="${ALERT_EMAIL:-it-alerts@polywood.com}"

read -p "  Jira base URL [https://polywood.atlassian.net]: " JIRA_URL
JIRA_URL="${JIRA_URL:-https://polywood.atlassian.net}"

read -p "  Jira project key [ITIS]: " JIRA_PROJECT
JIRA_PROJECT="${JIRA_PROJECT:-ITIS}"

read -p "  Google Calendar ID (leave empty to skip calendar sync): " CALENDAR_ID

read -p "  Log retention days [30]: " LOG_RETENTION
LOG_RETENTION="${LOG_RETENTION:-30}"

# Deploy CloudFormation stack
echo ""
echo "▶ Deploying AWS infrastructure..."
echo "  This may take 5-10 minutes on first run..."

aws cloudformation deploy \
    --template-file cloudformation.yaml \
    --stack-name "${STACK_NAME}" \
    --capabilities CAPABILITY_NAMED_IAM \
    --region "${REGION}" \
    --parameter-overrides \
        Environment="${ENV}" \
        AlertEmail="${ALERT_EMAIL}" \
        JiraBaseUrl="${JIRA_URL}" \
        JiraProjectKey="${JIRA_PROJECT}" \
        GoogleCalendarId="${CALENDAR_ID}" \
        LogRetentionDays="${LOG_RETENTION}" \
    --no-fail-on-empty-changeset

echo "✓ Infrastructure deployed"

# Get stack outputs
echo ""
echo "▶ Retrieving stack outputs..."

BUCKET=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='FrontendBucketName'].OutputValue" \
    --output text \
    --region "${REGION}")

CLOUDFRONT_ID=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" \
    --output text \
    --region "${REGION}")

CLOUDFRONT_DOMAIN=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDomain'].OutputValue" \
    --output text \
    --region "${REGION}")

JIRA_SECRET=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='JiraSecretArn'].OutputValue" \
    --output text \
    --region "${REGION}")

CALENDAR_SECRET=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='GoogleCalendarSecretArn'].OutputValue" \
    --output text \
    --region "${REGION}")

ALERT_TOPIC=$(aws cloudformation describe-stacks \
    --stack-name "${STACK_NAME}" \
    --query "Stacks[0].Outputs[?OutputKey=='AlertTopicArn'].OutputValue" \
    --output text \
    --region "${REGION}")

echo "✓ S3 Bucket: ${BUCKET}"
echo "✓ CloudFront: ${CLOUDFRONT_DOMAIN}"

# Build frontend
echo ""
echo "▶ Building frontend application..."

cd ..
npm install
VITE_USE_API=true VITE_API_URL=/api npm run build

echo "✓ Frontend built"

# Upload to S3
echo ""
echo "▶ Uploading to S3..."

aws s3 sync dist/ "s3://${BUCKET}/" \
    --delete \
    --cache-control "max-age=31536000" \
    --region "${REGION}"

# Set cache headers for index.html (no cache)
aws s3 cp "s3://${BUCKET}/index.html" "s3://${BUCKET}/index.html" \
    --cache-control "no-cache, no-store, must-revalidate" \
    --content-type "text/html" \
    --metadata-directive REPLACE \
    --region "${REGION}"

echo "✓ Files uploaded"

# Invalidate CloudFront cache
echo ""
echo "▶ Invalidating CloudFront cache..."

aws cloudfront create-invalidation \
    --distribution-id "${CLOUDFRONT_ID}" \
    --paths "/*" \
    --region "${REGION}" \
    --output text > /dev/null

echo "✓ Cache invalidated"

# Print completion info
echo ""
echo "══════════════════════════════════════════════════════════════"
echo "  DEPLOYMENT COMPLETE"
echo "══════════════════════════════════════════════════════════════"
echo ""
echo "  Application URL:  https://${CLOUDFRONT_DOMAIN}"
echo ""
echo "══════════════════════════════════════════════════════════════"
echo "  NEXT STEPS - CONFIGURE SECRETS"
echo "══════════════════════════════════════════════════════════════"
echo ""
echo "  1. JIRA API TOKEN (Required for Jira integration)"
echo "     • Go to: https://id.atlassian.com/manage-profile/security/api-tokens"
echo "     • Create a new API token"
echo "     • Update the secret in AWS Secrets Manager:"
echo "       aws secretsmanager put-secret-value \\"
echo "         --secret-id ${JIRA_SECRET} \\"
echo "         --secret-string '{\"email\":\"your-email@polywood.com\",\"apiToken\":\"YOUR_TOKEN\"}'"
echo ""
if [ -n "${CALENDAR_ID}" ]; then
echo "  2. GOOGLE CALENDAR (Required for calendar sync)"
echo "     • Go to: Google Cloud Console → IAM & Admin → Service Accounts"
echo "     • Create a service account with Calendar API access"
echo "     • Download JSON key and share calendar with service account email"
echo "     • Update the secret:"
echo "       aws secretsmanager put-secret-value \\"
echo "         --secret-id ${CALENDAR_SECRET} \\"
echo "         --secret-string '\$(cat your-service-account-key.json)'"
echo ""
fi
echo "  3. CONFIRM ALERT SUBSCRIPTION"
echo "     • Check email (${ALERT_EMAIL}) for SNS subscription confirmation"
echo "     • Click the confirmation link to receive alerts"
echo ""
echo "══════════════════════════════════════════════════════════════"
echo "  MONITORING & LOGS"
echo "══════════════════════════════════════════════════════════════"
echo ""
echo "  CloudWatch Logs:"
echo "    • Storage API:  /aws/lambda/itis-command-board-storage-${ENV}"
echo "    • Jira API:     /aws/lambda/itis-command-board-jira-${ENV}"
echo "    • Calendar API: /aws/lambda/itis-command-board-calendar-${ENV}"
echo "    • API Gateway:  /aws/apigateway/itis-command-board-${ENV}"
echo ""
echo "  CloudWatch Alarms:"
echo "    • Lambda errors, API 5xx, DynamoDB throttling"
echo "    • Alerts sent to: ${ALERT_EMAIL}"
echo ""
echo "══════════════════════════════════════════════════════════════"
