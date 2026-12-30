# Deployment Architecture

## Overview

Monetra separates frontend application hosting from backend services and financial data infrastructure.

The web application and backend have different deployment responsibilities and should be managed independently.

## Deployment Components

### 1. Web Hosting

Hosts the React web application and static frontend assets.

Responsibilities:

- Serve the web application.
- Deliver static assets.
- Support browser access.
- Support PWA resources.
- Provide HTTPS.
- Support frontend deployment and rollback.

A static hosting platform may be used for the web application.

GitHub Pages may host static frontend assets if the application configuration supports it.

GitHub Pages is not a backend, database, or synchronization service.

### 2. Mobile Distribution

The mobile application is built using React Native and Expo.

Distribution may use:

- Development builds.
- Internal testing distribution.
- Official mobile application stores.

The final distribution strategy remains TBD.

### 3. Backend Hosting

Hosts the private backend service.

Responsibilities:

- API availability.
- Authentication.
- Financial data processing.
- Synchronization.
- Data persistence.
- Backup and recovery.

Backend hosting must be independent of static frontend hosting.

### 4. Database Hosting

Provides persistent storage for personal financial records.

Requirements:

- Secure access.
- Reliable persistence.
- Backup support.
- Recovery procedures.
- Appropriate availability.

The database provider remains TBD.

## Environment Strategy

The deployment architecture should support separate environments:

- **Development** — Local development and integration.
- **Production** — The live application and backend services.

Additional staging environments may be introduced when necessary.

## Configuration and Secrets

- Keep environment-specific configuration separate.
- Never commit secrets to the repository.
- Store production credentials in secure environment configuration.
- Do not expose backend secrets in frontend bundles.
- Validate required environment variables during deployment.

## Deployment Workflow

The intended deployment process:

1. Develop changes in feature branches.
2. Integrate changes into the development branch.
3. Run automated checks.
4. Verify release readiness.
5. Deploy approved changes to production.
6. Verify the deployed application and backend.
7. Maintain rollback and recovery procedures.

Exact CI/CD tooling remains TBD.

## Reliability and Monitoring

Deployment infrastructure should support:

- HTTPS.
- Application availability monitoring.
- Backend health checks.
- Error monitoring.
- Database backup.
- Deployment rollback.
- Recovery procedures.

## Open Decisions

- Web hosting provider.
- Backend hosting provider.
- Database provider.
- Mobile distribution process.
- CI/CD platform.
- Monitoring solution.
- Domain and DNS configuration.
