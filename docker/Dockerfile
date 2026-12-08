FROM python:3.12-slim

WORKDIR /app

COPY index.html favicon.ico CNAME ./
COPY models ./models
COPY config ./config

EXPOSE 8000

CMD ["python3", "-m", "http.server", "8000", "--bind", "0.0.0.0"]
