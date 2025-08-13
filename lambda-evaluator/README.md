# Pkl Evaluator Lambda Function

AWS Lambda function that safely evaluates Pkl code in a container.

## Security

- Input validation - Code size limit
- Sandboxed execution - Runs as non-root, minimal perms
- Network restrictions - No external network access during evaluation
  - Network access (`http:`, `https:` imports)
- Resource limits - Execution Timeout + output size limit
- File system isolation - Temporary files with restricted permissions
  - File system access (`pkl:read`, `file:` imports)

## Build Container for ECR

1. Login to your ECR repo with docker. Use your own URI:

   ```bash
   aws ecr get-login-password --region us-west-2 | docker login --username AWS --password-stdin 011891619792.dkr.ecr.us-west-2.amazonaws.com
   ```

2. Build for linux

   ```bash
   # Specifying architecture is critical in this step if your running macOS
   docker buildx build --platform linux/amd64 -t pkl-evaluator .
   ```

3. Specify your own `<repo-uri>:latest`

   ```
   docker tag pkl-evaluator:latest 011891619792.dkr.ecr.us-west-2.amazonaws.com/pkl-evaluator:latest

   docker push 011891619792.dkr.ecr.us-west-2.amazonaws.com/pkl-evaluator:latest
   ```

## Local Dev

1. Build:

   ```bash
   docker build -t pkl-evaluator .
   ```

2. Test:

   ```bash
   curl -X POST "http://localhost:9000/2015-03-31/functions/function/invocations" \
     -H "Content-Type: application/json" \
     -d '{"code": "name = \"test\"", "format": "json"}'
   ```

## API

### Request

```json
{
  "code": "name = \"example\"\nversion = 1.0",
  "format": "json"
}
```

### Response (Success)

```json
{
  "statusCode": 200,
  "headers": {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  },
  "body": {
    "output": "{\n  \"name\": \"example\",\n  \"version\": 1.0\n}",
    "format": "json",
    "timestamp": "2025-08-26T10:30:45.123Z",
    "duration": 145
  }
}
```

### Response (Error)

```json
{
  "statusCode": 500,
  "headers": {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
  },
  "body": {
    "error": "Pkl evaluation failed",
    "details": "Pkl error message details..."
  }
}
```
