# Use a slim Python base image that is suitable for deployment
FROM python:3.10-slim

# Set environment variables
ENV PYTHONUNBUFFERED 1
ENV APP_HOME /app
WORKDIR $APP_HOME

# Install necessary system dependencies for OpenCV (cv2) and PIL
# Required packages for building cv2/ultralytics often include libjpeg, zlib, etc.
RUN apt-get update && apt-get install -y \
    libgl1-mesa-glx \
    libsm6 \
    libxext6 \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements file and install Python packages first (leverages Docker caching)
COPY ai-service/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy the entire ai-service codebase
COPY ai-service/ .

# Vercel requires the container to listen on the default port (8080 is common, but 8000 is used in your main.py)
# Since main.py runs on 8000, we use that.
EXPOSE 8000

# Define the command to run the FastAPI app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]