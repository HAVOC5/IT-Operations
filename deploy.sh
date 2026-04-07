AWSTemplateFormatVersion: '2010-09-09'
Description: 'IT/IS Command Board - AWS Infrastructure with Monitoring & Alerting'

Parameters:
  Environment:
    Type: String
    Default: prod
    AllowedValues: [dev, staging, prod]
  JiraBaseUrl:
    Type: String
    Default: 'https://polywood.atlassian.net'
    Description: 'Your Jira Cloud URL'
  JiraProjectKey:
    Type: String
    Default: 'ITIS'
    Description: 'Jira project key for incidents'
  AlertEmail:
    Type: String
    Default: 'it-alerts@polywood.com'
    Description: 'Email address for alerts'
  GoogleCalendarId:
    Type: String
    Default: ''
    Description: 'Google Calendar ID for on-call sync (leave empty to disable)'
  LogRetentionDays:
    Type: Number
    Default: 30
    AllowedValues: [7, 14, 30, 60, 90]
    Description: 'CloudWatch log retention in days'

Resources:
  # ============================================================
  # SNS TOPIC FOR ALERTS
  # ============================================================
  AlertTopic:
    Type: AWS::SNS::Topic
    Properties:
      TopicName: !Sub 'itis-command-board-alerts-${Environment}'
      DisplayName: 'IT/IS Command Board Alerts'

  AlertEmailSubscription:
    Type: AWS::SNS::Subscription
    Properties:
      TopicArn: !Ref AlertTopic
      Protocol: email
      Endpoint: !Ref AlertEmail

  # ============================================================
  # S3 BUCKETS
  # ============================================================
  FrontendBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub 'itis-command-board-${Environment}-${AWS::AccountId}'
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true
      WebsiteConfiguration:
        IndexDocument: index.html
        ErrorDocument: index.html

  LogsBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub 'itis-command-board-logs-${Environment}-${AWS::AccountId}'
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true
      OwnershipControls:
        Rules:
          - ObjectOwnership: BucketOwnerPreferred
      LifecycleConfiguration:
        Rules:
          - Id: DeleteOldLogs
            Status: Enabled
            ExpirationInDays: !Ref LogRetentionDays

  LogsBucketPolicy:
    Type: AWS::S3::BucketPolicy
    Properties:
      Bucket: !Ref LogsBucket
      PolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Principal:
              Service: logging.s3.amazonaws.com
            Action: s3:PutObject
            Resource: !Sub '${LogsBucket.Arn}/*'

  CloudFrontOAI:
    Type: AWS::CloudFront::CloudFrontOriginAccessIdentity
    Properties:
      CloudFrontOriginAccessIdentityConfig:
        Comment: !Sub 'OAI for ITIS Command Board ${Environment}'

  FrontendBucketPolicy:
    Type: AWS::S3::BucketPolicy
    Properties:
      Bucket: !Ref FrontendBucket
      PolicyDocument:
        Statement:
          - Effect: Allow
            Principal:
              CanonicalUser: !GetAtt CloudFrontOAI.S3CanonicalUserId
            Action: s3:GetObject
            Resource: !Sub '${FrontendBucket.Arn}/*'

  CloudFrontDistribution:
    Type: AWS::CloudFront::Distribution
    Properties:
      DistributionConfig:
        Enabled: true
        DefaultRootObject: index.html
        Origins:
          - Id: S3Origin
            DomainName: !GetAtt FrontendBucket.RegionalDomainName
            S3OriginConfig:
              OriginAccessIdentity: !Sub 'origin-access-identity/cloudfront/${CloudFrontOAI}'
          - Id: APIOrigin
            DomainName: !Sub '${ApiGateway}.execute-api.${AWS::Region}.amazonaws.com'
            CustomOriginConfig:
              HTTPSPort: 443
              OriginProtocolPolicy: https-only
        DefaultCacheBehavior:
          TargetOriginId: S3Origin
          ViewerProtocolPolicy: redirect-to-https
          CachePolicyId: 658327ea-f89d-4fab-a63d-7e88639e58f6
          Compress: true
        CacheBehaviors:
          - PathPattern: '/api/*'
            TargetOriginId: APIOrigin
            ViewerProtocolPolicy: https-only
            CachePolicyId: 4135ea2d-6df8-44a3-9df3-4b5a84be39ad
            OriginRequestPolicyId: b689b0a8-53d0-40ab-baf2-68738e2966ac
            AllowedMethods: [GET, HEAD, OPTIONS, PUT, POST, PATCH, DELETE]
        CustomErrorResponses:
          - ErrorCode: 403
            ResponseCode: 200
            ResponsePagePath: /index.html
          - ErrorCode: 404
            ResponseCode: 200
            ResponsePagePath: /index.html
        PriceClass: PriceClass_100
        Logging:
          Bucket: !GetAtt LogsBucket.DomainName
          Prefix: 'cloudfront/'
          IncludeCookies: false

  # ============================================================
  # DYNAMODB TABLE
  # ============================================================
  StorageTable:
    Type: AWS::DynamoDB::Table
    Properties:
      TableName: !Sub 'itis-command-board-${Environment}'
      BillingMode: PAY_PER_REQUEST
      AttributeDefinitions:
        - AttributeName: pk
          AttributeType: S
        - AttributeName: sk
          AttributeType: S
      KeySchema:
        - AttributeName: pk
          KeyType: HASH
        - AttributeName: sk
          KeyType: RANGE
      PointInTimeRecoverySpecification:
        PointInTimeRecoveryEnabled: true

  # ============================================================
  # SECRETS MANAGER
  # ============================================================
  JiraSecret:
    Type: AWS::SecretsManager::Secret
    Properties:
      Name: !Sub 'itis-command-board/${Environment}/jira'
      Description: 'Jira API credentials'
      SecretString: '{"email":"REPLACE@polywood.com","apiToken":"REPLACE_WITH_JIRA_API_TOKEN"}'

  GoogleCalendarSecret:
    Type: AWS::SecretsManager::Secret
    Properties:
      Name: !Sub 'itis-command-board/${Environment}/google-calendar'
      Description: 'Google Calendar service account credentials'
      SecretString: '{"configured":false}'

  # ============================================================
  # CLOUDWATCH LOG GROUPS
  # ============================================================
  StorageFunctionLogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: !Sub '/aws/lambda/itis-command-board-storage-${Environment}'
      RetentionInDays: !Ref LogRetentionDays

  JiraFunctionLogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: !Sub '/aws/lambda/itis-command-board-jira-${Environment}'
      RetentionInDays: !Ref LogRetentionDays

  CalendarFunctionLogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: !Sub '/aws/lambda/itis-command-board-calendar-${Environment}'
      RetentionInDays: !Ref LogRetentionDays

  ApiAccessLogGroup:
    Type: AWS::Logs::LogGroup
    Properties:
      LogGroupName: !Sub '/aws/apigateway/itis-command-board-${Environment}'
      RetentionInDays: !Ref LogRetentionDays

  # ============================================================
  # IAM ROLE FOR LAMBDA
  # ============================================================
  LambdaExecutionRole:
    Type: AWS::IAM::Role
    Properties:
      RoleName: !Sub 'itis-command-board-lambda-${Environment}'
      AssumeRolePolicyDocument:
        Version: '2012-10-17'
        Statement:
          - Effect: Allow
            Principal:
              Service: lambda.amazonaws.com
            Action: sts:AssumeRole
      ManagedPolicyArns:
        - arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole
      Policies:
        - PolicyName: DynamoDBAccess
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action:
                  - dynamodb:GetItem
                  - dynamodb:PutItem
                  - dynamodb:UpdateItem
                  - dynamodb:DeleteItem
                  - dynamodb:Query
                  - dynamodb:Scan
                Resource: !GetAtt StorageTable.Arn
        - PolicyName: SecretsAccess
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action: secretsmanager:GetSecretValue
                Resource:
                  - !Ref JiraSecret
                  - !Ref GoogleCalendarSecret
        - PolicyName: SNSPublish
          PolicyDocument:
            Version: '2012-10-17'
            Statement:
              - Effect: Allow
                Action: sns:Publish
                Resource: !Ref AlertTopic

  # ============================================================
  # LAMBDA FUNCTIONS
  # ============================================================
  StorageFunction:
    Type: AWS::Lambda::Function
    DependsOn: StorageFunctionLogGroup
    Properties:
      FunctionName: !Sub 'itis-command-board-storage-${Environment}'
      Runtime: nodejs18.x
      Handler: index.handler
      Role: !GetAtt LambdaExecutionRole.Arn
      Timeout: 30
      MemorySize: 256
      Environment:
        Variables:
          TABLE_NAME: !Ref StorageTable
          ENVIRONMENT: !Ref Environment
          ALERT_TOPIC_ARN: !Ref AlertTopic
      Code:
        ZipFile: |
          const { DynamoDBClient, GetItemCommand, PutItemCommand, DeleteItemCommand, QueryCommand } = require('@aws-sdk/client-dynamodb');
          const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');
          const { marshall, unmarshall } = require('@aws-sdk/util-dynamodb');
          
          const dynamodb = new DynamoDBClient({});
          const sns = new SNSClient({});
          const TABLE_NAME = process.env.TABLE_NAME;
          const ALERT_TOPIC_ARN = process.env.ALERT_TOPIC_ARN;
          const ENV = process.env.ENVIRONMENT;
          
          const log = (level, message, data = {}) => {
            console.log(JSON.stringify({ timestamp: new Date().toISOString(), level, service: 'storage-api', environment: ENV, message, ...data }));
          };
          
          const sendAlert = async (title, details, severity = 'ERROR') => {
            try {
              await sns.send(new PublishCommand({
                TopicArn: ALERT_TOPIC_ARN,
                Subject: `[${severity}] IT/IS Command Board: ${title}`,
                Message: `
          ════════════════════════════════════════════════════════════
          IT/IS COMMAND BOARD ALERT
          ════════════════════════════════════════════════════════════
          
          SEVERITY: ${severity}
          TIME: ${new Date().toISOString()}
          ENVIRONMENT: ${ENV}
          COMPONENT: Storage API
          
          ISSUE: ${title}
          
          DETAILS:
          ${details}
          
          ════════════════════════════════════════════════════════════
          WHERE TO LOOK:
          • CloudWatch Logs: /aws/lambda/itis-command-board-storage-${ENV}
          • DynamoDB Console: Table itis-command-board-${ENV}
          
          IMMEDIATE ACTIONS:
          1. Check CloudWatch Logs for full stack trace
          2. Verify DynamoDB table is accessible
          3. Check IAM role permissions
          ════════════════════════════════════════════════════════════
                `
              }));
            } catch (e) { log('ERROR', 'Failed to send alert', { error: e.message }); }
          };
          
          exports.handler = async (event) => {
            const requestId = event.requestContext?.requestId || 'unknown';
            const { httpMethod, pathParameters, body } = event;
            const key = pathParameters?.key;
            const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,PUT,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'X-Request-Id': requestId };
            
            log('INFO', 'Request received', { requestId, httpMethod, key });
            
            try {
              if (httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
              
              if (httpMethod === 'GET' && key) {
                const result = await dynamodb.send(new GetItemCommand({ TableName: TABLE_NAME, Key: marshall({ pk: 'data', sk: key }) }));
                if (result.Item) {
                  log('INFO', 'Item retrieved', { requestId, key });
                  return { statusCode: 200, headers, body: unmarshall(result.Item).value };
                }
                return { statusCode: 404, headers, body: JSON.stringify({ error: 'Not found' }) };
              }
              
              if (httpMethod === 'PUT' && key) {
                await dynamodb.send(new PutItemCommand({ TableName: TABLE_NAME, Item: marshall({ pk: 'data', sk: key, value: body, updatedAt: new Date().toISOString() }) }));
                log('INFO', 'Item saved', { requestId, key });
                return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
              }
              
              if (httpMethod === 'DELETE' && key) {
                await dynamodb.send(new DeleteItemCommand({ TableName: TABLE_NAME, Key: marshall({ pk: 'data', sk: key }) }));
                log('INFO', 'Item deleted', { requestId, key });
                return { statusCode: 200, headers, body: JSON.stringify({ success: true }) };
              }
              
              if (httpMethod === 'GET' && !key) {
                const prefix = event.queryStringParameters?.prefix || '';
                const result = await dynamodb.send(new QueryCommand({ TableName: TABLE_NAME, KeyConditionExpression: 'pk = :pk AND begins_with(sk, :prefix)', ExpressionAttributeValues: marshall({ ':pk': 'data', ':prefix': prefix }) }));
                const keys = result.Items?.map(item => unmarshall(item).sk) || [];
                return { statusCode: 200, headers, body: JSON.stringify(keys) };
              }
              
              return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid request' }) };
            } catch (error) {
              log('ERROR', 'Request failed', { requestId, error: error.message, stack: error.stack });
              await sendAlert('Storage API Error', `Request: ${httpMethod} ${key}\nError: ${error.message}\nStack: ${error.stack}`);
              return { statusCode: 500, headers, body: JSON.stringify({ error: error.message, requestId }) };
            }
          };

  JiraFunction:
    Type: AWS::Lambda::Function
    DependsOn: JiraFunctionLogGroup
    Properties:
      FunctionName: !Sub 'itis-command-board-jira-${Environment}'
      Runtime: nodejs18.x
      Handler: index.handler
      Role: !GetAtt LambdaExecutionRole.Arn
      Timeout: 30
      MemorySize: 256
      Environment:
        Variables:
          JIRA_BASE_URL: !Ref JiraBaseUrl
          JIRA_PROJECT_KEY: !Ref JiraProjectKey
          JIRA_SECRET_ARN: !Ref JiraSecret
          ENVIRONMENT: !Ref Environment
          ALERT_TOPIC_ARN: !Ref AlertTopic
      Code:
        ZipFile: |
          const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');
          const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');
          
          const secretsClient = new SecretsManagerClient({});
          const sns = new SNSClient({});
          let jiraCredentials = null;
          const ENV = process.env.ENVIRONMENT;
          const ALERT_TOPIC_ARN = process.env.ALERT_TOPIC_ARN;
          
          const log = (level, message, data = {}) => {
            console.log(JSON.stringify({ timestamp: new Date().toISOString(), level, service: 'jira-api', environment: ENV, message, ...data }));
          };
          
          const sendAlert = async (title, details, severity = 'ERROR') => {
            try {
              await sns.send(new PublishCommand({
                TopicArn: ALERT_TOPIC_ARN,
                Subject: `[${severity}] IT/IS Command Board: ${title}`,
                Message: `
          ════════════════════════════════════════════════════════════
          IT/IS COMMAND BOARD ALERT
          ════════════════════════════════════════════════════════════
          
          SEVERITY: ${severity}
          TIME: ${new Date().toISOString()}
          ENVIRONMENT: ${ENV}
          COMPONENT: Jira Integration
          
          ISSUE: ${title}
          
          DETAILS:
          ${details}
          
          ════════════════════════════════════════════════════════════
          WHERE TO LOOK:
          • CloudWatch Logs: /aws/lambda/itis-command-board-jira-${ENV}
          • Jira Admin: ${process.env.JIRA_BASE_URL}/admin
          • Secrets Manager: itis-command-board/${ENV}/jira
          
          IMMEDIATE ACTIONS:
          1. Check if Jira API token is valid (may be expired)
          2. Verify service account has project access
          3. Check Jira status: https://status.atlassian.com
          ════════════════════════════════════════════════════════════
                `
              }));
            } catch (e) { log('ERROR', 'Failed to send alert', { error: e.message }); }
          };
          
          async function getJiraCredentials() {
            if (jiraCredentials) return jiraCredentials;
            const result = await secretsClient.send(new GetSecretValueCommand({ SecretId: process.env.JIRA_SECRET_ARN }));
            jiraCredentials = JSON.parse(result.SecretString);
            return jiraCredentials;
          }
          
          async function jiraRequest(method, path, body, requestId) {
            const creds = await getJiraCredentials();
            if (creds.apiToken === 'REPLACE_WITH_JIRA_API_TOKEN') {
              throw new Error('Jira API token not configured - update secret in AWS Secrets Manager');
            }
            const auth = Buffer.from(`${creds.email}:${creds.apiToken}`).toString('base64');
            log('INFO', 'Jira API request', { requestId, method, path });
            
            const response = await fetch(`${process.env.JIRA_BASE_URL}/rest/api/3${path}`, {
              method,
              headers: { 'Authorization': `Basic ${auth}`, 'Content-Type': 'application/json', 'Accept': 'application/json' },
              body: body ? JSON.stringify(body) : undefined
            });
            
            if (!response.ok) {
              const error = await response.text();
              log('ERROR', 'Jira API error', { requestId, status: response.status, error });
              if (response.status === 401 || response.status === 403) {
                await sendAlert('Jira Authentication Failed', `Status: ${response.status}\nThe API token may be expired or revoked.\n\nError: ${error}`, 'CRITICAL');
              }
              throw new Error(`Jira API error: ${response.status} - ${error}`);
            }
            return response.json();
          }
          
          exports.handler = async (event) => {
            const requestId = event.requestContext?.requestId || 'unknown';
            const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'X-Request-Id': requestId };
            
            try {
              if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
              
              const body = event.body ? JSON.parse(event.body) : {};
              const action = event.pathParameters?.action;
              log('INFO', 'Jira request', { requestId, action });
              
              if (action === 'create-incident') {
                const result = await jiraRequest('POST', '/issue', { fields: { project: { key: process.env.JIRA_PROJECT_KEY }, issuetype: { name: 'Incident' }, summary: body.summary, description: { type: 'doc', version: 1, content: [{ type: 'paragraph', content: [{ type: 'text', text: body.description || '' }] }] } } }, requestId);
                return { statusCode: 200, headers, body: JSON.stringify({ key: result.key, id: result.id }) };
              }
              
              if (action === 'create-aar') {
                const result = await jiraRequest('POST', '/issue', { fields: { project: { key: process.env.JIRA_PROJECT_KEY }, issuetype: { name: 'AAR' }, summary: `AAR: ${body.title}` } }, requestId);
                if (body.incidentKey) {
                  await jiraRequest('POST', '/issueLink', { type: { name: 'AAR Link' }, inwardIssue: { key: result.key }, outwardIssue: { key: body.incidentKey } }, requestId);
                }
                return { statusCode: 200, headers, body: JSON.stringify({ key: result.key, id: result.id }) };
              }
              
              if (action === 'create-action-item') {
                const result = await jiraRequest('POST', '/issue', { fields: { project: { key: process.env.JIRA_PROJECT_KEY }, issuetype: { name: 'Action Item' }, summary: body.summary, duedate: body.dueDate } }, requestId);
                if (body.aarKey) {
                  await jiraRequest('POST', '/issueLink', { type: { name: 'Action Item Link' }, inwardIssue: { key: result.key }, outwardIssue: { key: body.aarKey } }, requestId);
                }
                return { statusCode: 200, headers, body: JSON.stringify({ key: result.key, id: result.id }) };
              }
              
              if (action === 'health-check') {
                await jiraRequest('GET', '/myself', null, requestId);
                return { statusCode: 200, headers, body: JSON.stringify({ healthy: true }) };
              }
              
              return { statusCode: 400, headers, body: JSON.stringify({ error: 'Unknown action' }) };
            } catch (error) {
              log('ERROR', 'Request failed', { requestId, error: error.message });
              await sendAlert('Jira Integration Error', `Action: ${event.pathParameters?.action}\nError: ${error.message}`);
              return { statusCode: 500, headers, body: JSON.stringify({ error: error.message, requestId }) };
            }
          };

  CalendarFunction:
    Type: AWS::Lambda::Function
    DependsOn: CalendarFunctionLogGroup
    Properties:
      FunctionName: !Sub 'itis-command-board-calendar-${Environment}'
      Runtime: nodejs18.x
      Handler: index.handler
      Role: !GetAtt LambdaExecutionRole.Arn
      Timeout: 60
      MemorySize: 256
      Environment:
        Variables:
          GOOGLE_CALENDAR_SECRET_ARN: !Ref GoogleCalendarSecret
          CALENDAR_ID: !Ref GoogleCalendarId
          ENVIRONMENT: !Ref Environment
          ALERT_TOPIC_ARN: !Ref AlertTopic
      Code:
        ZipFile: |
          const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');
          const { SNSClient, PublishCommand } = require('@aws-sdk/client-sns');
          const crypto = require('crypto');
          
          const secretsClient = new SecretsManagerClient({});
          const sns = new SNSClient({});
          const ENV = process.env.ENVIRONMENT;
          const ALERT_TOPIC_ARN = process.env.ALERT_TOPIC_ARN;
          const CALENDAR_ID = process.env.CALENDAR_ID;
          
          const log = (level, message, data = {}) => {
            console.log(JSON.stringify({ timestamp: new Date().toISOString(), level, service: 'calendar-api', environment: ENV, message, ...data }));
          };
          
          const sendAlert = async (title, details, severity = 'ERROR') => {
            try {
              await sns.send(new PublishCommand({
                TopicArn: ALERT_TOPIC_ARN,
                Subject: `[${severity}] IT/IS Command Board: ${title}`,
                Message: `
          ════════════════════════════════════════════════════════════
          IT/IS COMMAND BOARD ALERT
          ════════════════════════════════════════════════════════════
          
          SEVERITY: ${severity}
          TIME: ${new Date().toISOString()}
          ENVIRONMENT: ${ENV}
          COMPONENT: Calendar Sync
          
          ISSUE: ${title}
          
          DETAILS:
          ${details}
          
          ════════════════════════════════════════════════════════════
          WHERE TO LOOK:
          • CloudWatch Logs: /aws/lambda/itis-command-board-calendar-${ENV}
          • Google Cloud Console: APIs & Services
          • Secrets Manager: itis-command-board/${ENV}/google-calendar
          
          IMMEDIATE ACTIONS:
          1. Verify Google service account credentials
          2. Check calendar sharing permissions
          3. Verify API is enabled in Google Cloud Console
          ════════════════════════════════════════════════════════════
                `
              }));
            } catch (e) { log('ERROR', 'Failed to send alert', { error: e.message }); }
          };
          
          function createJWT(sa) {
            const header = { alg: 'RS256', typ: 'JWT' };
            const now = Math.floor(Date.now() / 1000);
            const claim = { iss: sa.client_email, scope: 'https://www.googleapis.com/auth/calendar', aud: 'https://oauth2.googleapis.com/token', exp: now + 3600, iat: now };
            const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
            const unsigned = `${b64(header)}.${b64(claim)}`;
            const sign = crypto.createSign('RSA-SHA256');
            sign.update(unsigned);
            return `${unsigned}.${sign.sign(sa.private_key, 'base64url')}`;
          }
          
          async function getAccessToken() {
            const result = await secretsClient.send(new GetSecretValueCommand({ SecretId: process.env.GOOGLE_CALENDAR_SECRET_ARN }));
            const sa = JSON.parse(result.SecretString);
            if (!sa.private_key || sa.configured === false) {
              throw new Error('Google Calendar credentials not configured');
            }
            const jwt = createJWT(sa);
            const response = await fetch('https://oauth2.googleapis.com/token', {
              method: 'POST',
              headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
              body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`
            });
            if (!response.ok) throw new Error(`Google OAuth error: ${await response.text()}`);
            return (await response.json()).access_token;
          }
          
          async function syncCalendar(token, events, type) {
            const calId = encodeURIComponent(CALENDAR_ID || 'primary');
            let synced = 0, deleted = 0;
            
            // List existing events from our app
            const listUrl = `https://www.googleapis.com/calendar/v3/calendars/${calId}/events?privateExtendedProperty=source%3Ditis-command-board&privateExtendedProperty=type%3D${type}`;
            const listRes = await fetch(listUrl, { headers: { Authorization: `Bearer ${token}` } });
            const existing = listRes.ok ? (await listRes.json()).items || [] : [];
            const existingMap = {};
            existing.forEach(e => { if (e.extendedProperties?.private?.eventId) existingMap[e.extendedProperties.private.eventId] = e.id; });
            
            const newIds = new Set(events.map(e => e.id));
            
            // Delete removed events
            for (const [eventId, googleId] of Object.entries(existingMap)) {
              if (!newIds.has(eventId)) {
                await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calId}/events/${googleId}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
                deleted++;
              }
            }
            
            // Create/update events
            for (const event of events) {
              const calEvent = {
                summary: event.title,
                description: event.description,
                start: { date: event.startDate },
                end: { date: event.endDate },
                extendedProperties: { private: { source: 'itis-command-board', type, eventId: event.id } }
              };
              
              if (existingMap[event.id]) {
                await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calId}/events/${existingMap[event.id]}`, {
                  method: 'PUT',
                  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                  body: JSON.stringify(calEvent)
                });
              } else {
                await fetch(`https://www.googleapis.com/calendar/v3/calendars/${calId}/events`, {
                  method: 'POST',
                  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
                  body: JSON.stringify(calEvent)
                });
              }
              synced++;
            }
            return { synced, deleted };
          }
          
          exports.handler = async (event) => {
            const requestId = event.requestContext?.requestId || 'unknown';
            const headers = { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'X-Request-Id': requestId };
            
            try {
              if (event.httpMethod === 'OPTIONS') return { statusCode: 200, headers, body: '' };
              
              const body = JSON.parse(event.body || '{}');
              const action = event.pathParameters?.action;
              log('INFO', 'Calendar request', { requestId, action });
              
              if (action === 'sync') {
                if (!CALENDAR_ID) {
                  log('WARN', 'Calendar sync skipped - no calendar ID');
                  return { statusCode: 200, headers, body: JSON.stringify({ skipped: true, reason: 'No calendar ID configured' }) };
                }
                const token = await getAccessToken();
                const result = await syncCalendar(token, body.events || [], body.type || 'oncall');
                log('INFO', 'Calendar sync complete', { requestId, ...result });
                return { statusCode: 200, headers, body: JSON.stringify({ success: true, ...result }) };
              }
              
              if (action === 'health-check') {
                if (!CALENDAR_ID) return { statusCode: 200, headers, body: JSON.stringify({ healthy: true, configured: false }) };
                await getAccessToken();
                return { statusCode: 200, headers, body: JSON.stringify({ healthy: true, configured: true }) };
              }
              
              return { statusCode: 400, headers, body: JSON.stringify({ error: 'Unknown action' }) };
            } catch (error) {
              log('ERROR', 'Request failed', { requestId, error: error.message });
              if (!error.message.includes('not configured')) {
                await sendAlert('Calendar Sync Error', `Error: ${error.message}`);
              }
              return { statusCode: 500, headers, body: JSON.stringify({ error: error.message, requestId }) };
            }
          };

  # ============================================================
  # API GATEWAY
  # ============================================================
  ApiGateway:
    Type: AWS::ApiGatewayV2::Api
    Properties:
      Name: !Sub 'itis-command-board-api-${Environment}'
      ProtocolType: HTTP
      CorsConfiguration:
        AllowHeaders: ['*']
        AllowMethods: ['*']
        AllowOrigins: ['*']

  ApiStage:
    Type: AWS::ApiGatewayV2::Stage
    Properties:
      ApiId: !Ref ApiGateway
      StageName: '$default'
      AutoDeploy: true
      AccessLogSettings:
        DestinationArn: !GetAtt ApiAccessLogGroup.Arn
        Format: '{"requestId":"$context.requestId","ip":"$context.identity.sourceIp","method":"$context.httpMethod","path":"$context.path","status":"$context.status","latency":"$context.responseLatency"}'

  StorageIntegration:
    Type: AWS::ApiGatewayV2::Integration
    Properties:
      ApiId: !Ref ApiGateway
      IntegrationType: AWS_PROXY
      IntegrationUri: !GetAtt StorageFunction.Arn
      PayloadFormatVersion: '2.0'

  StorageRouteGet:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'GET /api/storage/{key}'
      Target: !Sub 'integrations/${StorageIntegration}'

  StorageRoutePut:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'PUT /api/storage/{key}'
      Target: !Sub 'integrations/${StorageIntegration}'

  StorageRouteDelete:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'DELETE /api/storage/{key}'
      Target: !Sub 'integrations/${StorageIntegration}'

  StorageRouteList:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'GET /api/storage'
      Target: !Sub 'integrations/${StorageIntegration}'

  JiraIntegration:
    Type: AWS::ApiGatewayV2::Integration
    Properties:
      ApiId: !Ref ApiGateway
      IntegrationType: AWS_PROXY
      IntegrationUri: !GetAtt JiraFunction.Arn
      PayloadFormatVersion: '2.0'

  JiraRoute:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'POST /api/jira/{action}'
      Target: !Sub 'integrations/${JiraIntegration}'

  CalendarIntegration:
    Type: AWS::ApiGatewayV2::Integration
    Properties:
      ApiId: !Ref ApiGateway
      IntegrationType: AWS_PROXY
      IntegrationUri: !GetAtt CalendarFunction.Arn
      PayloadFormatVersion: '2.0'

  CalendarRoute:
    Type: AWS::ApiGatewayV2::Route
    Properties:
      ApiId: !Ref ApiGateway
      RouteKey: 'POST /api/calendar/{action}'
      Target: !Sub 'integrations/${CalendarIntegration}'

  StorageFunctionPermission:
    Type: AWS::Lambda::Permission
    Properties:
      FunctionName: !Ref StorageFunction
      Action: lambda:InvokeFunction
      Principal: apigateway.amazonaws.com
      SourceArn: !Sub 'arn:aws:execute-api:${AWS::Region}:${AWS::AccountId}:${ApiGateway}/*'

  JiraFunctionPermission:
    Type: AWS::Lambda::Permission
    Properties:
      FunctionName: !Ref JiraFunction
      Action: lambda:InvokeFunction
      Principal: apigateway.amazonaws.com
      SourceArn: !Sub 'arn:aws:execute-api:${AWS::Region}:${AWS::AccountId}:${ApiGateway}/*'

  CalendarFunctionPermission:
    Type: AWS::Lambda::Permission
    Properties:
      FunctionName: !Ref CalendarFunction
      Action: lambda:InvokeFunction
      Principal: apigateway.amazonaws.com
      SourceArn: !Sub 'arn:aws:execute-api:${AWS::Region}:${AWS::AccountId}:${ApiGateway}/*'

  # ============================================================
  # CLOUDWATCH ALARMS
  # ============================================================
  StorageLambdaErrorAlarm:
    Type: AWS::CloudWatch::Alarm
    Properties:
      AlarmName: !Sub 'itis-storage-errors-${Environment}'
      AlarmDescription: 'Storage Lambda errors - check CloudWatch logs'
      MetricName: Errors
      Namespace: AWS/Lambda
      Statistic: Sum
      Period: 300
      EvaluationPeriods: 1
      Threshold: 1
      ComparisonOperator: GreaterThanOrEqualToThreshold
      Dimensions:
        - Name: FunctionName
          Value: !Ref StorageFunction
      AlarmActions:
        - !Ref AlertTopic
      TreatMissingData: notBreaching

  JiraLambdaErrorAlarm:
    Type: AWS::CloudWatch::Alarm
    Properties:
      AlarmName: !Sub 'itis-jira-errors-${Environment}'
      AlarmDescription: 'Jira Lambda errors - check API token and connectivity'
      MetricName: Errors
      Namespace: AWS/Lambda
      Statistic: Sum
      Period: 300
      EvaluationPeriods: 1
      Threshold: 1
      ComparisonOperator: GreaterThanOrEqualToThreshold
      Dimensions:
        - Name: FunctionName
          Value: !Ref JiraFunction
      AlarmActions:
        - !Ref AlertTopic
      TreatMissingData: notBreaching

  CalendarLambdaErrorAlarm:
    Type: AWS::CloudWatch::Alarm
    Properties:
      AlarmName: !Sub 'itis-calendar-errors-${Environment}'
      AlarmDescription: 'Calendar Lambda errors - check Google credentials'
      MetricName: Errors
      Namespace: AWS/Lambda
      Statistic: Sum
      Period: 300
      EvaluationPeriods: 1
      Threshold: 1
      ComparisonOperator: GreaterThanOrEqualToThreshold
      Dimensions:
        - Name: FunctionName
          Value: !Ref CalendarFunction
      AlarmActions:
        - !Ref AlertTopic
      TreatMissingData: notBreaching

  ApiGateway5xxAlarm:
    Type: AWS::CloudWatch::Alarm
    Properties:
      AlarmName: !Sub 'itis-api-5xx-${Environment}'
      AlarmDescription: 'API Gateway 5xx errors detected'
      MetricName: 5XXError
      Namespace: AWS/ApiGateway
      Statistic: Sum
      Period: 300
      EvaluationPeriods: 1
      Threshold: 5
      ComparisonOperator: GreaterThanOrEqualToThreshold
      Dimensions:
        - Name: ApiId
          Value: !Ref ApiGateway
      AlarmActions:
        - !Ref AlertTopic
      TreatMissingData: notBreaching

  DynamoDBThrottleAlarm:
    Type: AWS::CloudWatch::Alarm
    Properties:
      AlarmName: !Sub 'itis-dynamodb-throttle-${Environment}'
      AlarmDescription: 'DynamoDB throttling - may need capacity increase'
      MetricName: ThrottledRequests
      Namespace: AWS/DynamoDB
      Statistic: Sum
      Period: 300
      EvaluationPeriods: 1
      Threshold: 1
      ComparisonOperator: GreaterThanOrEqualToThreshold
      Dimensions:
        - Name: TableName
          Value: !Ref StorageTable
      AlarmActions:
        - !Ref AlertTopic
      TreatMissingData: notBreaching

Outputs:
  FrontendBucketName:
    Value: !Ref FrontendBucket
  CloudFrontDomain:
    Value: !GetAtt CloudFrontDistribution.DomainName
  CloudFrontDistributionId:
    Value: !Ref CloudFrontDistribution
  ApiEndpoint:
    Value: !Sub 'https://${ApiGateway}.execute-api.${AWS::Region}.amazonaws.com'
  DynamoDBTable:
    Value: !Ref StorageTable
  JiraSecretArn:
    Value: !Ref JiraSecret
  GoogleCalendarSecretArn:
    Value: !Ref GoogleCalendarSecret
  AlertTopicArn:
    Value: !Ref AlertTopic
  LogsBucket:
    Value: !Ref LogsBucket
