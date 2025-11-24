import os
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity

class GraphManager:
    def __init__(self):
        self.nodes = [] # List of dicts: {'id': 'filename', 'group': 1}
        self.embeddings = [] # List of numpy arrays
        self.filenames = [] # List of filenames corresponding to embeddings

    def add_image(self, filename, embedding):
        if filename in self.filenames:
            return # Already exists
        
        self.filenames.append(filename)
        self.embeddings.append(embedding)
        self.nodes.append({'id': filename, 'group': 1}) # Group can be used for clustering later

    def get_graph_data(self, threshold=0.5):
        """
        Computes edges based on cosine similarity of embeddings.
        Returns nodes and links for the force graph.
        """
        if not self.embeddings:
            return {'nodes': [], 'links': []}

        # Stack embeddings into a matrix
        emb_matrix = np.stack(self.embeddings)
        
        # Compute cosine similarity matrix
        sim_matrix = cosine_similarity(emb_matrix)
        
        links = []
        num_images = len(self.filenames)
        
        for i in range(num_images):
            for j in range(i + 1, num_images):
                sim = sim_matrix[i][j]
                if sim > threshold:
                    links.append({
                        'source': self.filenames[i],
                        'target': self.filenames[j],
                        'value': float(sim) # Weight of the edge
                    })
        
        return {
            'nodes': self.nodes,
            'links': links
        }
