from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from typing import List

from .model import FeatureExtractor
from .graph_logic import GraphManager

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Directories
UPLOAD_DIR = "data/images"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Initialize components
feature_extractor = FeatureExtractor()
graph_manager = GraphManager()

# Mount static files to serve images
app.mount("/images", StaticFiles(directory=UPLOAD_DIR), name="images")
app.mount("/static", StaticFiles(directory="backend/static"), name="static")

@app.get("/")
def read_root():
    return FileResponse("backend/static/index.html")

@app.post("/upload")
async def upload_images(files: List[UploadFile] = File(...)):
    uploaded_files = []
    for file in files:
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        
        # Save file
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Extract features
        embedding = feature_extractor.extract(file_path)
        
        if embedding is not None:
            graph_manager.add_image(file.filename, embedding)
            uploaded_files.append(file.filename)
    
    return {"message": f"Processed {len(uploaded_files)} images", "files": uploaded_files}

@app.get("/graph-data")
def get_graph_data(threshold: float = 0.6):
    return graph_manager.get_graph_data(threshold=threshold)

@app.get("/health")
def health_check():
    return {"status": "ok"}
