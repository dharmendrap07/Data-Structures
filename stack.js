let stack = [];
let queue = [];

function pushStack() {
  const input = document.getElementById('stackInput').value;
  if (input) {
    stack.push(input);
    document.getElementById('stackInput').value = '';
    displayStack();
  }
}

function popStack() {
  if (stack.length > 0) {
    stack.pop();
    displayStack();
  } else {
    alert("Stack is empty");
  }
}

function displayStack() {
  document.getElementById('stackDisplay').innerText = stack.slice().reverse().join(' → ');
}

function enqueue() {
  const input = document.getElementById('queueInput').value;
  if (input) {
    queue.push(input);
    document.getElementById('queueInput').value = '';
    displayQueue();
  }
}

function dequeue() {
  if (queue.length > 0) {
    queue.shift();
    displayQueue();
  } else {
    alert("Queue is empty");
  }
}

function displayQueue() {
  document.getElementById('queueDisplay').innerText = queue.join(' → ');
}
