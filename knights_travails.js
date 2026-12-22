function knightMoves(start, destination) {
  const queue = [[start]];

  const visited = new Set([start.join(",")]);

  while (queue.length > 0) {
    const path = queue.shift();

    const current = path[path.length - 1];

    if (current[0] === destination[0] && current[1] === destination[1]) {
      return path;
    }

    const validMoves = getValidKnightMoves(...current);
    for (const move of validMoves) {
      const key = move.join(",");

      if (!visited.has(key)) {
        visited.add(key);

        queue.push([...path, move]);
      }
    }
  }
}

function getValidKnightMoves(x, y) {
  const offsets = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
  ];
  return offsets
    .map(([deltaX, deltaY]) => [x + deltaX, y + deltaY])
    .filter(([xPos, yPos]) => xPos >= 0 && xPos <= 7 && yPos >= 0 && yPos <= 7);
}

console.log(knightMoves([0, 0], [3, 3]));
