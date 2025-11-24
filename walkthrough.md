# Walkthrough - CNN Image Similarity Force Graph

## Project Overview
This project visualizes the similarity between images using a **Force-Directed Graph**.
- **Nodes**: Images.
- **Edges**: Connect images that look similar (based on ResNet50 feature embeddings).
- **Clustering**: Similar images naturally group together in 3D space.

## Prerequisites
- Python 3.8+
- `pip`

## Setup & Run

1.  **Install Dependencies**
    ```bash
    pip3 install -r backend/requirements.txt
    ```

2.  **Start the Application**
    ```bash
    python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
    ```

3.  **Access the Interface**
    Open your browser and go to:
    [http://localhost:8000](http://localhost:8000)

## Usage
1.  **Upload Images**: Click "Select Images" and choose a batch of images (e.g., 10-20 images of different categories like cats, dogs, cars).
2.  **Wait for Processing**: The backend extracts features using ResNet50.
3.  **Explore**:
    - **Rotate**: Left-click and drag.
    - **Zoom**: Scroll wheel.
    - **Pan**: Right-click and drag.
4.  **Adjust Threshold**: Use the slider to change the similarity threshold. Higher threshold = fewer, stronger connections.

## How it Works
1.  **FastAPI** receives the uploaded images.
2.  **PyTorch (ResNet50)** extracts a 2048-dimensional feature vector for each image.
3.  **Cosine Similarity** is calculated between all pairs of images.
4.  **Force Graph** (frontend) renders the nodes and pulls connected nodes together.
