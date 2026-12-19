// M37 uses the same fixed positions (top, right, bottom, left) as Game.turned.
function turn(board, dial) {
  return board.map((value, i) => i === (dial + 2) % 4 ? value : (value + 1) % 4)
}
function solution(board, goal) {
  const queue = [[board, []]]
  const seen = new Set([board.join('')])
  for (const [state, path] of queue) {
    if (state.every((value, i) => value === goal[i])) return path
    for (let dial = 0; dial < 4; dial++) {
      const next = turn(state, dial)
      const key = next.join('')
      if (!seen.has(key)) {
        seen.add(key)
        queue.push([next, [...path, dial]])
      }
    }
  }
  throw Error('Unreachable board')
}
