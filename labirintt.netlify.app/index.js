const levels = [
  [ // Level 1
    [0,0,1,0],
    [1,0,1,0],
    [0,0,0,0],
    [1,1,1,0],
  ],
  [ // Level 2
    [0,1,0,0],
    [0,1,0,1],
    [0,0,0,1],
    [1,1,0,0],
  ],
  [ // Level 3
    [0,1,0,0],
    [0,0,0,1],
    [1,1,0,0],
    [0,0,1,0],
  ],
  [ // Level 4
    [0,0,1,0],
    [1,0,1,0],
    [1,0,0,0],
    [1,1,1,0],
  ],
  [ // Level 5
    [0,0,0,1],
    [1,1,0,1],
    [0,0,0,0],
    [0,1,1,0],
  ]
];

let currentLevel = 0;
let player = { x: 0, y: 0 };
const exit = { x: 3, y: 3 };
const mazeEl = document.getElementById('maze');
const msgEl = document.getElementById('message');
const levelEl = document.getElementById('level');

function renderMaze() {
  const mazeData = levels[currentLevel];
  const size = mazeData.length;
  mazeEl.style.gridTemplateColumns = `repeat(${size}, 35px)`;
  mazeEl.innerHTML = '';

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      if (mazeData[y][x] === 1) cell.classList.add('wall');
      if (player.x === x && player.y === y) cell.classList.add('player');
      if (exit.x === x && exit.y === y) cell.classList.add('exit');
      mazeEl.appendChild(cell);
    }
  }
}

function move(direction) {
  const maze = levels[currentLevel];
  const size = maze.length;
  let { x, y } = player;
  if (direction === 'up' && y > 0 && maze[y - 1][x] === 0) y--;
  if (direction === 'down' && y < size - 1 && maze[y + 1][x] === 0) y++;
  if (direction === 'left' && x > 0 && maze[y][x - 1] === 0) x--;
  if (direction === 'right' && x < size - 1 && maze[y][x + 1] === 0) x++;

  player = { x, y };
  renderMaze();
  checkWin();
}

function checkWin() {
  if (player.x === exit.x && player.y === exit.y) {
    msgEl.textContent = `Level ${currentLevel + 1} tugadi!`;
    setTimeout(() => {
      currentLevel++;
      if (currentLevel >= levels.length) {
        msgEl.textContent = "Tabriklaymiz! Barcha level tugadi!";
      } else {
        levelEl.textContent = currentLevel + 1;
        player = { x: 0, y: 0 };
        msgEl.textContent = '';
        renderMaze();
      }
    }, 1000);
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'w') move('up');
  if (e.key === 's') move('down');
  if (e.key === 'a') move('left');
  if (e.key === 'd') move('right');
});

renderMaze();
