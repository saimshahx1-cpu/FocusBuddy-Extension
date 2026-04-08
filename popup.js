// 1. Audio Logic
const playBtn = document.getElementById('playBtn');
// Ek free copyright-free rain sound link (Aap apni file bhi use kar sakte hain)
const audio = new Audio('https://www.soundjay.com/nature/rain-01.mp3'); 
audio.loop = true;

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.innerText = 'Pause ⏸️';
    playBtn.style.background = '#ff4b2b'; // Pause hone par rang tabdeel
  } else {
    audio.pause();
    playBtn.innerText = 'Play ▶️';
    playBtn.style.background = '#00d4ff';
  }
});

// 2. To-Do List Logic
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

// Browser ki memory se purane tasks uthana
chrome.storage.sync.get(['tasks'], (result) => {
  if (result.tasks) {
    result.tasks.forEach(task => addTaskToUI(task));
  }
});

// Enter dabane par task add karna
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && taskInput.value.trim() !== "") {
    const newTask = taskInput.value;
    addTaskToUI(newTask);
    saveTask(newTask);
    taskInput.value = "";
  }
});

function addTaskToUI(taskText) {
  const li = document.createElement('li');
  li.innerHTML = `<span>${taskText}</span> <button class="del-btn" style="padding:2px 8px; font-size:10px;">X</button>`;
  
  // Delete button ka kaam
  li.querySelector('.del-btn').addEventListener('click', () => {
    li.remove();
    removeTask(taskText);
  });
  
  taskList.appendChild(li);
}

function saveTask(task) {
  chrome.storage.sync.get(['tasks'], (result) => {
    const tasks = result.tasks || [];
    tasks.push(task);
    chrome.storage.sync.set({ tasks: tasks });
  });
}

function removeTask(taskText) {
  chrome.storage.sync.get(['tasks'], (result) => {
    const tasks = result.tasks.filter(t => t !== taskText);
    chrome.storage.sync.set({ tasks: tasks });
  });
}