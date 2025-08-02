class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

let root = null;

function insertNode(node, value) {
  if (value < node.value) {
    if (node.left === null) {
      node.left = new Node(value);
    } else {
      insertNode(node.left, value);
    }
  } else {
    if (node.right === null) {
      node.right = new Node(value);
    } else {
      insertNode(node.right, value);
    }
  }
}

function insert() {
  const input = document.getElementById('inputValue');
  const value = parseInt(input.value);
  if (isNaN(value)) return;
  if (root === null) {
    root = new Node(value);
  } else {
    insertNode(root, value);
  }
  input.value = '';
  renderTree();
}

function clearTree() {
  root = null;
  document.getElementById('tree').innerHTML = '';
}

function renderTree() {
  const treeDiv = document.getElementById('tree');
  treeDiv.innerHTML = '';
  if (root) {
    const nodeElement = createNodeElement(root);
    treeDiv.appendChild(nodeElement);
  }
}

function createNodeElement(node) {
  const container = document.createElement('div');
  container.style.position = 'relative';

  const nodeDiv = document.createElement('div');
  nodeDiv.className = 'node';
  nodeDiv.textContent = node.value;
  container.appendChild(nodeDiv);

  if (node.left || node.right) {
    const childrenDiv = document.createElement('div');
    childrenDiv.className = 'children';

    if (node.left) {
      const leftLine = document.createElement('div');
      leftLine.className = 'line left';
      nodeDiv.appendChild(leftLine);
      const leftChild = createNodeElement(node.left);
      childrenDiv.appendChild(leftChild);
    } else {
      const empty = document.createElement('div');
      empty.style.width = '60px';
      childrenDiv.appendChild(empty);
    }

    if (node.right) {
      const rightLine = document.createElement('div');
      rightLine.className = 'line right';
      nodeDiv.appendChild(rightLine);
      const rightChild = createNodeElement(node.right);
      childrenDiv.appendChild(rightChild);
    } else {
      const empty = document.createElement('div');
      empty.style.width = '60px';
      childrenDiv.appendChild(empty);
    }

    container.appendChild(childrenDiv);
  }

  return container;
}
