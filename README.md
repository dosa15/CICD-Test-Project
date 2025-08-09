# Dockerized Node.js AWS Lambda CI/CD Demo

This project is a minimal Node.js REST API running in Docker, which remotely invokes an AWS Lambda function. It is designed to demonstrate end-to-end CI/CD automation using Bitbucket Pipelines (and optionally GitLab CI/CD), with secure cloud secret management and best practices for containerized development.

---

## Features

- **Express.js Server:** Handles HTTP requests and exposes a `/invoke` endpoint.
- **AWS Lambda Integration:** Invokes an AWS Lambda function using the AWS SDK.
- **Dockerized:** Easily build and run the app in containers.
- **CI/CD Automation:** Example pipeline configs for Bitbucket and GitLab.
- **Secure Secrets:** Uses environment variables; `.env` file excluded from version control via `.gitignore`.

---

## Getting Started

### Prerequisites

- Node.js 22.x or newer
- Docker
- AWS account with a Lambda function and IAM user for invocation

### Local Development

1. Clone the repository:
