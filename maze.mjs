import test from "node:test";
import assert from "node:assert/strict";
import { carve, route } from "../components/maze.mjs";

for (let i = 0; i < 5; i++) {
  const cols = 13 + i * 3,
    rows = 9 + i * 2;
  test(`${cols} by ${rows} maze is connected and hints reach the portal`, () => {
    const cells = carve(cols, rows);
    const seen = new Set([0]);
    for (const cell of seen) {
      for (const next of cells[cell]) {
        assert.ok(cells[next].includes(cell));
        seen.add(next);
      }
    }
    assert.equal(seen.size, cols * rows);
    const exit = cells.length - 1;
    let player = 0;
    for (let step = 0; player !== exit; step++) {
      assert.ok(step < cells.length);
      const hints = route(cells, player, exit);
      assert.ok(hints.length <= 3 && cells[player].includes(hints[0]));
      player = hints[0];
    }
  });
}
