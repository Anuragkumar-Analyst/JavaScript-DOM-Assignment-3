// TAB SWITCHING
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active-content'));

    tab.classList.add('active');
    document.getElementById(tab.dataset.target).classList.add('active-content');
  });
});

// TO-DO LIST
const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if (!task) return;

  const li = document.createElement('li');
  li.textContent = task;

  const del = document.createElement('span');
  del.textContent = '❌';
  del.addEventListener('click', () => li.remove());

  li.appendChild(del);
  taskList.appendChild(li);
  taskInput.value = '';
});

// CALCULATOR
const display = document.getElementById('display');
const buttons = document.querySelectorAll('#calc button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'C') display.value = '';
    else if (value === '=') {
      try { display.value = eval(display.value); }
      catch { display.value = 'Error'; }
    } else { display.value += value; }
  });
});

// DIGITAL CLOCK
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');

  document.getElementById('clock-box').textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();
