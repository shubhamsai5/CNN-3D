const { useState, useEffect, useRef } = React;

const App = () => {
    const [images, setImages] = useState([]);
    const [graphData, setGraphData] = useState({ nodes: [], links: [] });
    const [threshold, setThreshold] = useState(0.6);
    const [loading, setLoading] = useState(false);

    const fetchGraph = async () => {
        try {
            const res = await fetch(`/graph-data?threshold=${threshold}`);
            const data = await res.json();
            setGraphData(data);
        } catch (e) {
            console.error("Failed to fetch graph data:", e);
        }
    };

    useEffect(() => {
        fetchGraph();
    }, [threshold]);

    const handleUpload = async (files) => {
        setLoading(true);
        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('files', files[i]);
        }
        try {
            await fetch('/upload', { method: 'POST', body: formData });
            await fetchGraph();
        } catch (e) {
            alert("Upload failed: " + e.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative w-full h-full">
            {loading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80">
                    <div className="w-12 h-12 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
                </div>
            )}
            
            <Sidebar 
                onUpload={handleUpload} 
                threshold={threshold} 
                setThreshold={setThreshold}
                stats={{ nodes: graphData.nodes.length, links: graphData.links.length }}
            />
            
            <ForceGraph data={graphData} />
        </div>
    );
};

const Sidebar = ({ onUpload, threshold, setThreshold, stats }) => {
    return (
        <div className="absolute top-5 left-5 w-80 p-6 glass rounded-2xl z-10 text-white">
            <h1 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                Neural Graph 3D
            </h1>
            
            <div className="mb-6">
                <label className="block text-sm text-gray-400 mb-2">Upload Images</label>
                <label className="flex items-center justify-center w-full p-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer transition-colors">
                    <span className="font-medium">Select Files</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={(e) => onUpload(e.target.files)} />
                </label>
            </div>

            <div className="mb-6">
                <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400">Similarity Threshold</label>
                    <span className="text-sm font-mono">{threshold}</span>
                </div>
                <input 
                    type="range" min="0" max="1" step="0.05" 
                    value={threshold} 
                    onChange={(e) => setThreshold(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500"
                />
            </div>

            <div className="flex justify-between text-xs text-gray-500 pt-4 border-t border-white/10">
                <span>{stats.nodes} Nodes</span>
                <span>{stats.links} Edges</span>
            </div>
        </div>
    );
};

const ForceGraph = ({ data }) => {
    const containerRef = useRef();
    const graphRef = useRef();

    useEffect(() => {
        if (!containerRef.current) return;

        try {
            if (typeof ForceGraph3D === 'undefined') {
                throw new Error("ForceGraph3D is not defined. Library failed to load.");
            }

            const Graph = ForceGraph3D()
                (containerRef.current)
                .backgroundColor('#050505')
                .nodeLabel('id')
                .nodeThreeObject(node => {
                    try {
                        // Create a sprite for the image
                        const imgTexture = new THREE.TextureLoader().load(`/images/${node.id}`);
                        // imgTexture.colorSpace = THREE.SRGBColorSpace; // Removed for compatibility
                        const material = new THREE.SpriteMaterial({ map: imgTexture });
                        const sprite = new THREE.Sprite(material);
                        sprite.scale.set(20, 20, 1);
                        return sprite;
                    } catch (err) {
                        console.error("Error creating node sprite:", err);
                        return null;
                    }
                })
                .linkWidth(link => link.value * 2)
                .linkColor(() => 'rgba(100, 108, 255, 0.4)')
                .linkOpacity(0.5);

            graphRef.current = Graph;

            const resize = () => {
                Graph.width(window.innerWidth);
                Graph.height(window.innerHeight);
            };
            window.addEventListener('resize', resize);
            
            return () => window.removeEventListener('resize', resize);
        } catch (err) {
            console.error("Graph initialization error:", err);
            document.getElementById('error-log').style.display = 'block';
            document.getElementById('error-log').innerText += "Graph Init Error: " + err.message + "\n";
        }
    }, []);

    useEffect(() => {
        if (graphRef.current) {
            graphRef.current.graphData(data);
        }
    }, [data]);

    return <div ref={containerRef} className="w-full h-full" />;
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
