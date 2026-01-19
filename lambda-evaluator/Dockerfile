FROM public.ecr.aws/lambda/nodejs:18

# Install Pkl - detect architecture and download correct binary
RUN yum update -y && \
    yum install -y wget && \
    ARCH=$(uname -m) && \
    if [ "$ARCH" = "x86_64" ]; then \
        PKL_ARCH="linux-amd64"; \
    elif [ "$ARCH" = "aarch64" ]; then \
        PKL_ARCH="linux-aarch64"; \
    else \
        echo "Unsupported architecture: $ARCH" && exit 1; \
    fi && \
    echo "Downloading Pkl for architecture: $PKL_ARCH" && \
    wget https://github.com/apple/pkl/releases/download/0.30.2/pkl-${PKL_ARCH} \
    -O /usr/local/bin/pkl && \
    chmod +x /usr/local/bin/pkl && \
    yum clean all

# Verify Pkl install
RUN /usr/local/bin/pkl --version

# Copy function code
COPY src/ ${LAMBDA_TASK_ROOT}/

CMD ["index.handler"]