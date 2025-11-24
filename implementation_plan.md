# Implementation Plan - CNN Image Similarity Force Graph

# Goal Description
Create a "standout" Deep Learning Capstone project that visualizes image relationships using a Convolutional Neural Network (CNN) and a Force-Directed Graph.
The system will extract feature embeddings from images using a pre-trained CNN (e.g., ResNet). Images will be represented as nodes in a graph, with edges connecting images that are visually similar (based on cosine similarity of their embeddings). This allows for an interactive, clustering visualization of the dataset.

## User Review Required
> [!IMPORTANT]
> **Dataset**: I will start with a small set of placeholder images or CIFAR-10 subset for demonstration. You can upload your own dataset later.
> **Compute**: Running CNN inference locally requires some CPU/GPU power. I will use a lightweight model (ResNet18 or MobileNet) by default for responsiveness.

## Proposed Changes

### Project Structure
- `/backend`: Python FastAPI application.
- `/frontend`: React Vite application.
- `/data`: Directory for storing uploaded images and computed embeddings.

### Backend (FastAPI + PyTorch)
#### [NEW] `backend/main.py`
- FastAPI entry point.
- Endpoints:
    - `POST /upload`: Accept image, save, run inference, update graph.
    - `GET /graph`: Return nodes (images) and edges (similarities).
    - `GET /images/{filename}`: Serve static image files.

#### [NEW] `backend/model.py`
- Load pre-trained model (ResNet or MobileNetV2).
- Function `get_embedding(image)`: Returns vector.

#### [NEW] `backend/graph_logic.py`
- Manage list of images and embeddings.
- Function `compute_edges(embeddings, threshold)`: Generate edges for the force graph based on similarity.

### Frontend (React + Vite)
#### [NEW] `frontend/src/App.jsx`
- Main layout with a sidebar for controls (upload, threshold slider) and main area for the graph.

#### [NEW] `frontend/src/components/ForceGraph.jsx`
- Wrapper around `react-force-graph-2d` (or 3d).
- Render nodes as circular images.
- Handle clicks to show full-size image.

### Deployment
#### [NEW] `Dockerfile`
- Multi-stage build or separate containers for frontend/backend to simplify deployment (e.g. to Render.com).

## Verification Plan

### Automated Tests
- Backend: Test API endpoints using `pytest` (upload, graph data format).
- Frontend: Ensure graph component renders without crashing.

### Manual Verification
1.  Start backend and frontend.
2.  Upload 5-10 images of different categories (e.g., 3 cats, 3 planes).
3.  Verify that "cat" nodes cluster together and "plane" nodes cluster together in the force graph.
4.  Verify "standout" visual effects (hover states, smooth transitions).
