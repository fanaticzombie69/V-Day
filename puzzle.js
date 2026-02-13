// Navigation
function goBack() {
  window.history.back();
}

const ALL_WORDS = [
'FOREVER',
'ILOVEYOU',
'TERRACE',
'TUITION',
'FEVICOL',
'STAIRS',
'ELDECO',
'UDDHAV',
'TOGETHER',
'ROMANCE',
'SOULMATE',
'FATTU',
'BETU',
'BACCHA',
'BAEBY',
'BEBA',
'ARSHU',
'FAGUNI',
'OM',
'AARSHIA',
'SWEETHEART',
'ABHINAV',
'KOHLI',
'GUPTA',
'THIRTY',
'OCTOBER',
'JUNE',
'FREAKY',
'BLACKGOLD',
'HUGGIE',
'SUNSHINE',
'KUCHKUCH'
];

// Function to randomly select 10 words using Fisher-Yates shuffle
function getRandomWords(count = 10) {
  const shuffled = [...ALL_WORDS];
  
  // Fisher-Yates shuffle algorithm for true randomness
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled.slice(0, count);
}

// Selected words for current game
let WORDS = [];

const GRID_SIZE = 15;
let grid = [];
let foundWords = new Set();
let isSelecting = false;
let selectedCells = [];
let startCell = null;

// Initialize grid
function initializeGrid() {
  grid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(''));
  
  // Place words in grid
  WORDS.forEach(word => {
    let placed = false;
    let attempts = 0;
    
    while (!placed && attempts < 100) {
      const direction = Math.random() < 0.5 ? 'horizontal' : 'vertical';
      const row = Math.floor(Math.random() * GRID_SIZE);
      const col = Math.floor(Math.random() * GRID_SIZE);
      
      if (canPlaceWord(word, row, col, direction)) {
        placeWord(word, row, col, direction);
        placed = true;
      }
      attempts++;
    }
  });
  
  // Fill empty cells with random letters
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      if (grid[i][j] === '') {
        grid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      }
    }
  }
}

function canPlaceWord(word, row, col, direction) {
  if (direction === 'horizontal') {
    if (col + word.length > GRID_SIZE) return false;
    for (let i = 0; i < word.length; i++) {
      if (grid[row][col + i] !== '' && grid[row][col + i] !== word[i]) {
        return false;
      }
    }
  } else {
    if (row + word.length > GRID_SIZE) return false;
    for (let i = 0; i < word.length; i++) {
      if (grid[row + i][col] !== '' && grid[row + i][col] !== word[i]) {
        return false;
      }
    }
  }
  return true;
}

function placeWord(word, row, col, direction) {
  for (let i = 0; i < word.length; i++) {
    if (direction === 'horizontal') {
      grid[row][col + i] = word[i];
    } else {
      grid[row + i][col] = word[i];
    }
  }
}

// Render grid
function renderGrid() {
  const gridElement = document.getElementById('wordGrid');
  gridElement.innerHTML = '';
  
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.textContent = grid[i][j];
      cell.dataset.row = i;
      cell.dataset.col = j;
      
      // Mouse events
      cell.addEventListener('mousedown', handleMouseDown);
      cell.addEventListener('mouseenter', handleMouseEnter);
      cell.addEventListener('mouseup', handleMouseUp);
      
      // Touch events for mobile
      cell.addEventListener('touchstart', handleTouchStart, { passive: false });
      cell.addEventListener('touchmove', handleTouchMove, { passive: false });
      cell.addEventListener('touchend', handleTouchEnd);
      
      gridElement.appendChild(cell);
    }
  }
  
  // Global mouse up to handle releasing outside grid
  document.addEventListener('mouseup', handleMouseUp);
}

// Mouse event handlers
function handleMouseDown(e) {
  e.preventDefault();
  isSelecting = true;
  startCell = {
    row: parseInt(e.target.dataset.row),
    col: parseInt(e.target.dataset.col)
  };
  selectedCells = [e.target];
  e.target.classList.add('selecting');
}

function handleMouseEnter(e) {
  if (!isSelecting) return;
  
  const currentRow = parseInt(e.target.dataset.row);
  const currentCol = parseInt(e.target.dataset.col);
  
  // Determine if we're moving horizontally or vertically
  const cells = getCellsInLine(startCell.row, startCell.col, currentRow, currentCol);
  
  // Clear previous selection
  selectedCells.forEach(cell => cell.classList.remove('selecting'));
  selectedCells = cells;
  
  // Highlight new selection
  cells.forEach(cell => cell.classList.add('selecting'));
}

function handleMouseUp(e) {
  if (!isSelecting) return;
  
  isSelecting = false;
  checkWord();
  
  // Clear selection highlighting
  selectedCells.forEach(cell => cell.classList.remove('selecting'));
  selectedCells = [];
  startCell = null;
}

// Touch event handlers
function handleTouchStart(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const target = document.elementFromPoint(touch.clientX, touch.clientY);
  
  if (target && target.classList.contains('grid-cell')) {
    isSelecting = true;
    startCell = {
      row: parseInt(target.dataset.row),
      col: parseInt(target.dataset.col)
    };
    selectedCells = [target];
    target.classList.add('selecting');
  }
}

function handleTouchMove(e) {
  e.preventDefault();
  if (!isSelecting) return;
  
  const touch = e.touches[0];
  const target = document.elementFromPoint(touch.clientX, touch.clientY);
  
  if (target && target.classList.contains('grid-cell')) {
    const currentRow = parseInt(target.dataset.row);
    const currentCol = parseInt(target.dataset.col);
    
    const cells = getCellsInLine(startCell.row, startCell.col, currentRow, currentCol);
    
    selectedCells.forEach(cell => cell.classList.remove('selecting'));
    selectedCells = cells;
    cells.forEach(cell => cell.classList.add('selecting'));
  }
}

function handleTouchEnd(e) {
  e.preventDefault();
  handleMouseUp(e);
}

// Get cells in a straight line (horizontal or vertical)
function getCellsInLine(startRow, startCol, endRow, endCol) {
  const cells = [];
  
  // Determine direction
  const isHorizontal = startRow === endRow;
  const isVertical = startCol === endCol;
  
  if (isHorizontal) {
    const minCol = Math.min(startCol, endCol);
    const maxCol = Math.max(startCol, endCol);
    for (let col = minCol; col <= maxCol; col++) {
      const cell = document.querySelector(`[data-row="${startRow}"][data-col="${col}"]`);
      if (cell) cells.push(cell);
    }
  } else if (isVertical) {
    const minRow = Math.min(startRow, endRow);
    const maxRow = Math.max(startRow, endRow);
    for (let row = minRow; row <= maxRow; row++) {
      const cell = document.querySelector(`[data-row="${row}"][data-col="${startCol}"]`);
      if (cell) cells.push(cell);
    }
  } else {
    // Not a straight line, just return start cell
    const cell = document.querySelector(`[data-row="${startRow}"][data-col="${startCol}"]`);
    if (cell) cells.push(cell);
  }
  
  return cells;
}

// Check if selected cells form a valid word
function checkWord() {
  if (selectedCells.length < 2) return;
  
  const word = selectedCells.map(cell => cell.textContent).join('');
  const reversedWord = word.split('').reverse().join('');
  
  // Check if word or its reverse is in the word list
  if (WORDS.includes(word) && !foundWords.has(word)) {
    markWordFound(word);
  } else if (WORDS.includes(reversedWord) && !foundWords.has(reversedWord)) {
    markWordFound(reversedWord);
  }
}

// Mark word as found
function markWordFound(word) {
  foundWords.add(word);
  
  // Highlight cells
  selectedCells.forEach(cell => {
    cell.classList.add('found');
  });
  
  // Update word list
  const wordItem = document.querySelector(`[data-word="${word}"]`);
  if (wordItem) {
    wordItem.classList.add('found');
  }
  
  // Update counter
  updateCounter();
  
  // Check if all words found
  if (foundWords.size === WORDS.length) {
    setTimeout(showCompletion, 500);
  }
}

// Update found counter
function updateCounter() {
  document.getElementById('foundCount').textContent = foundWords.size;
}

// Update the word list display with current selected words
function updateWordListDisplay() {
  const wordsGrid = document.querySelector('.words-grid');
  wordsGrid.innerHTML = '';
  
  // Emoji mapping for words
  	const emojiMap = {
    'FOREVER': '💍',
    'ILOVEYOU': '❤️',
    'TERRACE': '💍',
    'TUITION': '✨',
    'FEVICOL': '💖',
    'STAIRS': '💍',
    'ELDECO': '✨',
    'UDDHAV': '💖',
    'TOGETHER': '🤝',
    'ROMANCE': '💕',
    'SOULMATE': '💫',
    'FATTU': '💍',
    'BETU': '❤️',
    'BACCHA': '✨',
    'BAEBY': '💫',
    'BEBA': '💕',
    'ARSHU': '💫',
    'FAGUNI': '🌟',
    'OM': '💋',
    'AARSHIA': '💕',
    'SWEETHEART': '💖',
    'ABHINAV': '💍',
    'KOHLI': '❤️',
    'GUPTA': '✨',
    'THIRTY': '🌟',
    'OCTOBER': '💕',
    'JUNE': '💫',
    'FREAKY': '🌟',
    'BLACKGOLD': '💋',
    'HUGGIE': '🎯',
    'SUNSHINE': '💖',
    'KUCHKUCH': '💖',
    
  };
  
  WORDS.forEach(word => {
    const wordItem = document.createElement('div');
    wordItem.className = 'word-item';
    wordItem.dataset.word = word;
    wordItem.textContent = `${emojiMap[word] || '💖'} ${word}`;
    wordsGrid.appendChild(wordItem);
  });
}

// Show completion message
function showCompletion() {
  document.getElementById('completionMsg').classList.add('show');
}

// Reset puzzle
function resetPuzzle() {
  foundWords.clear();
  WORDS = getRandomWords(10); // Get new random 10 words
  initializeGrid();
  renderGrid();
  updateWordListDisplay(); // Update the word list display
  updateCounter();
  document.getElementById('completionMsg').classList.remove('show');
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  WORDS = getRandomWords(10); // Select random 10 words on first load
  initializeGrid();
  renderGrid();
  updateWordListDisplay(); // Display the selected words
  updateCounter();
});