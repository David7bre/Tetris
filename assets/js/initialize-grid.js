export const GRID_WIDTH = 10;
export const GRID_HEIGHT = 20;
export var gameGrid = Array.from({ length: GRID_HEIGHT }, () => Array(GRID_WIDTH).fill(0));

export function initializeGrid() {
  const gameContainer = document.querySelector('.game-container');
  gameContainer.innerHTML = '';

  for (var i = 0; i < GRID_HEIGHT; i++) {
    for (var j = 0; j < GRID_WIDTH; j++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      gameContainer.appendChild(cell);
    }
  }

  spawnTetromino();
}
