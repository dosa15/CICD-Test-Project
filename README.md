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
```
git clone https://bitbucket.org/hello_world_test_cicd/helloworldrepo.git
cd helloworldrepo
```

2. Install dependencies:
```
npm install
```


3. Create a `.env` file in the project root:
```
AWS_REGION=us-east-2
AWS_ACCESS_KEY_ID=your-key-id
AWS_SECRET_ACCESS_KEY=your-secret-key
LAMBDA_ARN=your-lambda-arn
PORT=3000
```


4. Start the server:
```
npm start
```


5. Or run with Docker:
```
docker build -t cicd .
docker run --env-file .env -p 3000:3000 cicd
```


6. Open `http://localhost:3000/invoke` to trigger the Lambda function.

---

## CI/CD Pipeline Setup

### Bitbucket Pipelines

- Enable Pipelines in your Bitbucket repo settings.
- Add the provided `bitbucket-pipelines.yml` file.
- Set AWS credentials and Lambda ARN in repository variables.

### GitLab CI/CD (Optional)

- Add a `.gitlab-ci.yml` file in the root as shown in project docs.
- Define CI variables in GitLab Settings > CI/CD > Variables.

---

## Security

- **Never commit your `.env` file.**
- `.env` and `node_modules/` are excluded via `.gitignore`.

---

## Showcase

This project demonstrates:
- Cloud REST integration via AWS Lambda
- Secure credential management
- Automated pipeline-based builds, tests, and deployments
- Cross-platform DevOps using Bitbucket/GitLab

---

## License

MIT

---

Feel free to fork or use this project as a template for learning modern cloud and CI/CD workflows!
