# CNN Image Similarity Universe 🌌

A Deep Learning Capstone project that visualizes relationships between images in a 3D interactive universe.

![Project Demo](https://raw.githubusercontent.com/shubhamsai5/CNN-3D/main/backend/static/demo_screenshot.png)
*(Note: Add a screenshot to `backend/static/demo_screenshot.png` for this image to appear)*

## 🚀 Overview

This application uses a **Convolutional Neural Network (ResNet50)** to extract feature embeddings from images. It then calculates the **Cosine Similarity** between these embeddings and visualizes the dataset as a **3D Force-Directed Graph**.

- **Nodes**: Represent images.
- **Links**: Connect images that are visually similar (above a certain threshold).
- **Clusters**: Similar images naturally group together in 3D space.

## 🛠️ Tech Stack

- **Backend**: Python, FastAPI, PyTorch (ResNet50), Scikit-learn
- **Frontend**: Vanilla JavaScript, Three.js, 3d-force-graph
- **Styling**: TailwindCSS, Glassmorphism UI

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/shubhamsai5/CNN-3D.git
    cd CNN-3D
    ```

2.  **Set up Python Environment**
    It is recommended to use a virtual environment.
    ```bash
    python3 -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

3.  **Install Dependencies**
    ```bash
    pip install -r backend/requirements.txt
    ```

## 🏃‍♂️ Usage

1.  **Start the Backend Server**
    ```bash
    uvicorn backend.main:app --reload --port 8000
    ```
    *Note: If port 8000 is busy, try `--port 8002`.*

2.  **Open the Application**
    Visit `http://127.0.0.1:8000` in your browser.

3.  **Upload Images**
    - Click **"Select Files"** in the sidebar.
    - Choose multiple images (e.g., a mix of cats, planes, and cars).
    - Watch the universe expand as images are processed!

4.  **Interact**
    - **Rotate/Zoom**: Left-click to rotate, scroll to zoom.
    - **Threshold Slider**: Adjust the similarity threshold to create or break connections.
    - **Hover**: Hover over nodes to see the image clearly.

## 📂 Project Structure

```
CNN-3D/
├── backend/
│   ├── main.py          # FastAPI application entry point
│   ├── model.py         # ResNet50 Feature Extractor
│   ├── graph_logic.py   # Graph node/link management
│   ├── requirements.txt # Python dependencies
│   └── static/          # Frontend assets (HTML/JS/CSS)
├── data/
│   └── images/          # Uploaded images are stored here
└── README.md
```

## 🧠 How It Works

1.  **Feature Extraction**: Every uploaded image is passed through a pre-trained ResNet50 model (minus the final classification layer) to generate a 2048-dimensional feature vector.
2.  **Similarity Calculation**: The system calculates the cosine similarity between the new image's vector and all existing vectors.
3.  **Graph Construction**: If the similarity score > threshold, a link is created. The force-directed algorithm positions the nodes based on these links.

## 📝 License

This project is open-source and available under the MIT License.
