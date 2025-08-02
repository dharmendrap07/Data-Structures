const canvas = document.getElementById('graphCanvas');
const ctx = canvas.getContext('2d');

let nodes = [];
let edges = [];

function addNode() {
  const nodeName = document.getElementById('nodeInput').value.trim();
  if (nodeName === '' || nodes.find(n => n.name === nodeName)) return;

  const x = Math.random() * (canvas.width - 100) + 50;
  const y = Math.random() * (canvas.height - 100) + 50;

  nodes.push({ name: nodeName, x, y });
  drawGraph();
  document.getElementById('nodeInput').value = '';
}

function addEdge() {
  const from = document.getElementById('edgeFrom').value.trim();
  const to = document.getElementById('edgeTo').value.trim();

  if (from === '' || to === '' || from === to) return;

  const fromNode = nodes.find(n => n.name === from);
  const toNode = nodes.find(n => n.name === to);

  if (!fromNode || !toNode) return;

  edges.push({ from: fromNode, to: toNode });
  drawGraph();

  document.getElementById('edgeFrom').value = '';
  document.getElementById('edgeTo').value = '';
}

function clearGraph() {
  nodes = [];
  edges = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawGraph() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#333';
  ctx.lineWidth = 2;
  edges.forEach(edge => {
    ctx.beginPath();
    ctx.moveTo(edge.from.x, edge.from.y);
    ctx.lineTo(edge.to.x, edge.to.y);
    ctx.stroke();
  });

  nodes.forEach(node => {
    ctx.beginPath();
    ctx.fillStyle = '#4caf50';
    ctx.arc(node.x, node.y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.stroke();

    ctx.fillStyle = '#fff';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.name, node.x, node.y);
  });
}
