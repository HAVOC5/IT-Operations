# IT/IS Command Board

POLYWOOD IT/IS Operations Command Board - Internal operations dashboard for IT/IS team management.

## Features

- **SITREP Dashboard** - Current status, IC on duty, upcoming work, quick links
- **Incidents** - Active incident tracking with Command Center, AAR library
- **Duty Roster** - On-call schedules, IC rotation, shift handoff notes
- **Ops Calendar** - Planned work and maintenance windows
- **Comms** - Communication templates for incidents and changes
- **Contacts** - Staff directory, Google Chat spaces reference
- **Process** - Issue response flow, severity levels, escalation paths
- **Admin Console** - User and role management (Admin only)

## Command Center

When running an active incident, click **🎯 COMMAND** to open the full-screen Command Center:
- **Update Timer** - Counts down to next required update based on SLA
- **Responder Board** - Track who's working the incident
- **Activity Timeline** - Log all actions, auto-feeds into AAR
- **Communications Log** - Pre-filled templates, one-click copy & send

## Roles

| Role | Access |
|------|--------|
| Admin | All tabs + User Management |
| Ops | All ops tabs (IT/IS team) |
| Stakeholder | Scheduled Work (read-only) |

---

## Quick Start (Development)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000

---

## Deployment

### Option 1: AWS (Recommended)

Full serverless deployment with shared storage and Jira integration.

```bash
# Make deploy script executable
chmod +x aws/deploy.sh

# Deploy to AWS
./aws/deploy.sh prod
```

See `aws/README.md` for detailed AWS deployment instructions.

**AWS Stack:**
- S3 + CloudFront (frontend hosting)
- API Gateway + Lambda (backend API)
- DynamoDB (shared storage)
- Secrets Manager (Jira credentials)

### Option 2: Static File Server (Nginx/IIS)

For simple deployments without Jira integration.

```bash
# Build for production
npm run build
```

Copy `dist/` contents to your web server. See `DEPLOYMENT.md` for server configs.

### Option 3: Docker

```bash
docker build -t itis-command-board .
docker run -p 80:80 itis-command-board
```

---

## SSO Integration

The app auto-logs in as admin for development. For production, update the SSO integration point in `src/ITISCommandBoard.jsx` (~line 35).

See `DEPLOYMENT.md` for SSO integration options (Google Workspace, Azure AD, Okta, reverse proxy auth).

---

## Customization

See `ITIS-Command-Board-Customization-Guide.docx` for detailed instructions on editing:

| What | Where |
|------|-------|
| Communication Templates | Search: `incidentTemplates` |
| Quick Links | Search: `Quick Links` |
| Staff Directory | Search: `const allStaff` |
| IC Eligible List | Search: `icEligible` |
| SLA Configuration | Search: `slaConfig` |
| Teams | Search: `defaultTeams` |

---

## Data Storage Keys

| Key | Contents |
|-----|----------|
| `itis-users` | User accounts and roles |
| `itis-teams` | Team definitions |
| `itis-oncall` | On-call schedules |
| `itis-ic` | IC rotation schedules |
| `itis-planned` | Planned work items |
| `itis-incidents` | Active/resolved incidents |
| `itis-aars` | After Action Reviews |
| `itis-handoff` | Shift handoff notes |

---

## Documentation

- `aws/README.md` - AWS deployment guide
- `DEPLOYMENT.md` - On-premise deployment guide
- `ITIS-Command-Board-Customization-Guide.docx` - How to edit content
- `ITIS-Jira-Project-Configuration.docx` - Jira project setup

---

## Support

For issues, contact IT/IS team.
