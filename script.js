const canvas = document.getElementById('graphCanvas');
const ctx = canvas.getContext('2d');
let nodes = [];
let edges = [];

// Generate random graph
function generateGraph(n = 6) {
  nodes = [];
  edges = [];

  // Random node positions
  for (let i = 0; i < n; i++) {
    nodes.push({
      id: i,
      name: String.fromCharCode(65 + i),
      x: Math.random() * 700 + 50,
      y: Math.random() * 400 + 50
    });
  }

  // Random connections
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.random() > 0.5) {
        edges.push({
          from: i,
          to: j,
          weight: Math.floor(Math.random() * 20) + 1
        });
      }
    }
  }

  drawGraph();
}

// Draw graph
function drawGraph(mstEdges = []) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw edges
  edges.forEach(e => {
    const from = nodes[e.from];
    const to = nodes[e.to];
    const isMST = mstEdges.includes(e);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.strokeStyle = isMST ? "#43a047" : "#90a4ae";
    ctx.lineWidth = isMST ? 4 : 2;
    ctx.stroke();

    // Weight label
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    ctx.fillStyle = "#000";
    ctx.fillText(e.weight, midX, midY);
  });

  // Draw nodes
  nodes.forEach(n => {
    ctx.beginPath();
    ctx.arc(n.x, n.y, 20, 0, Math.PI * 2);
    ctx.fillStyle = "#03a9f4";
    ctx.fill();
    ctx.strokeStyle = "#0277bd";
    ctx.stroke();
    ctx.fillStyle = "white";
    ctx.fillText(n.name, n.x - 5, n.y + 5);
  });
}

// Update traffic (random weights)
function updateTraffic() {
  edges.forEach(e => e.weight = Math.floor(Math.random() * 20) + 1);
  drawGraph();
}

// Prim's Algorithm - step by step
function primAlgorithmStepByStep() {
  const mstEdges = [];
  const selected = new Set([0]);
  const n = nodes.length;

  let interval = setInterval(() => {
    if (selected.size >= n) {
      clearInterval(interval);
      return;
    }

    let minEdge = null;

    edges.forEach(e => {
      const fromSelected = selected.has(e.from);
      const toSelected = selected.has(e.to);

      // Only edges with exactly one endpoint in MST
      if ((fromSelected && !toSelected) || (!fromSelected && toSelected)) {
        if (!minEdge || e.weight < minEdge.weight) {
          minEdge = e;
        }
      }
    });

    if (minEdge) {
      mstEdges.push(minEdge);

      // Add only the new node
      if (!selected.has(minEdge.from)) selected.add(minEdge.from);
      if (!selected.has(minEdge.to)) selected.add(minEdge.to);

      drawGraph(mstEdges);
    } else {
      clearInterval(interval);
    }
  }, 800); // 0.8 second per step
}

// Event listeners
document.getElementById('generateBtn').addEventListener('click', () => generateGraph());
document.getElementById('updateTrafficBtn').addEventListener('click', updateTraffic);
document.getElementById('primBtn').addEventListener('click', primAlgorithmStepByStep);

// Initial graph
generateGraph();
