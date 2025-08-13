#!/bin/sh

if [ -z "${AWS_LAMBDA_RUNTIME_API}" ]; then
    echo "Running locally via AWS Lambda Runtime Interface Emulator"
    exec /usr/local/bin/aws-lambda-rie /usr/bin/node index.js
else
    exec /usr/bin/node index.js
fi