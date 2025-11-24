import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image

class FeatureExtractor:
    def __init__(self):
        # Load pre-trained ResNet50
        self.model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)
        # Remove the classification layer (fc) to get feature embeddings
        self.model = nn.Sequential(*list(self.model.children())[:-1])
        self.model.eval()
        
        self.preprocess = transforms.Compose([
            transforms.Resize(256),
            transforms.CenterCrop(224),
            transforms.ToTensor(),
            transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
        ])

    def extract(self, image_path):
        """
        Extracts feature vector from an image.
        """
        try:
            img = Image.open(image_path).convert('RGB')
            img_tensor = self.preprocess(img)
            img_tensor = img_tensor.unsqueeze(0)  # Add batch dimension

            with torch.no_grad():
                features = self.model(img_tensor)
            
            # Flatten the features (1, 2048, 1, 1) -> (2048,)
            return features.flatten().numpy()
        except Exception as e:
            print(f"Error extracting features from {image_path}: {e}")
            return None
