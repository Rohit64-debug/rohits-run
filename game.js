import { carve, route } from "./maze.mjs";
import { draw } from "./draw";

export function mountGame(root) {
  const mint = "#62f5ce",
    gold = "#ffca60",
    white = "#f2f6ff";
  function element(tag, parent, text, styles = {}) {
    const item = document.createElement(tag);
    item.textContent = text;
    Object.assign(item.style, styles);
    parent.append(item);
    return item;
  }
  const panel = element("main", root, "", {
    width: "min(92vw, 780px, max(340px, 123dvh - 310px))",
    padding: "20px 0",
  });
  const small = {
    font: "bold 12px monospace",
    letterSpacing: "1.6px",
    color: "#aabbd9",
  };
  element("div", panel, "◆   ROHIT'S RUN   ◆", { ...small, color: mint });
  element("h1", panel, "Escape the Labyrinth", {
    margin: "5px 0",
    fontSize: "clamp(26px, 5vw, 44px)",
    letterSpacing: "-1px",
  });
  const message = element("div", panel, "", { color: gold, fontSize: "15px" });
  const row = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };
  const stats = element("div", panel, "", { ...row, margin: "20px 4px 10px" });
  const [levelText, movesText, timeText] = ["Level", "Moves", "Time"].map(
    (name) =>
      element("span", stats, name, {
        ...small,
        color: white,
        letterSpacing: "1px",
      }),
  );
  const board = element("canvas", panel, "", {
    display: "block",
    width: "100%",
    borderRadius: "14px",
    touchAction: "none",
    boxShadow: "0 12px 40px #02071988, 0 0 0 1px #42577b",
  });
  board.setAttribute(
    "aria-label",
    "Maze. Move the mint ghost to the golden portal.",
  );
  const ctx = board.getContext("2d");
  const actions = element("div", panel, "", {
    ...row,
    gap: "8px",
    marginTop: "16px",
  });
  function button(label, action) {
    const b = element("button", actions, label, {
      background: "#1b2943",
      color: white,
      border: "1px solid #394c6c",
      borderRadius: "9px",
      padding: "12px 4px",
      flex: 1,
      cursor: "pointer",
      font: "600 14px Segoe UI, sans-serif",
      touchAction: "manipulation",
    });
    b.onclick = () => {
      action();
      b.blur();
    };
    b.onmouseenter = () => (b.style.filter = "brightness(1.25)");
    b.onmouseleave = () => (b.style.filter = "");
    return b;
  }
  button("↺ Restart", reset);
  const hint = button("Show hint", () => {
    if (!won) {
      showing = !showing;
      render();
    }
  });
  const next = button("New maze", () => generate(won ? level + 1 : level));
  Object.assign(next.style, { background: mint, color: "#082a30" });
  element("p", panel, "Arrow keys or WASD to move · Swipe on mobile", {
    color: "#aabbd9",
    fontSize: "14px",
    margin: "14px 0 0",
  });

  let level,
    cols,
    rows,
    cells,
    exit,
    player,
    moves,
    started,
    won,
    showing,
    trail;
  // Each cell stores only the neighbours reachable without crossing a wall.
  function generate(number) {
    level = number;
    cols = 13 + 3 * Math.min(4, level - 1);
    rows = 9 + 2 * Math.min(4, level - 1);
    exit = cols * rows - 1;
    cells = carve(cols, rows);
    board.width = cols * 80 + 40;
    board.height = rows * 80 + 40;
    ctx.scale(2, 2);
    reset();
  }
  function reset() {
    player = moves = started = 0;
    won = showing = false;
    trail = [0];
    message.textContent = "Guide the mint ghost to the golden portal.";
    next.textContent = "New maze";
    render();
  }
  function timer() {
    const seconds = started
      ? Math.floor((performance.now() - started) / 1000)
      : 0;
    timeText.textContent =
      "TIME " +
      [Math.floor(seconds / 60), seconds % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
  }
  const interval = setInterval(() => {
    if (started && !won) timer();
  }, 200);
  function move(direction) {
    const target =
      player + { up: -cols, down: cols, left: -1, right: 1 }[direction];
    if (won || !cells[player].includes(target)) return;
    started ||= performance.now();
    player = target;
    moves++;
    if (trail.at(-2) === player) trail.pop();
    else trail.push(player);
    showing = false;
    if (player === exit) {
      won = true;
      message.textContent = "You escaped! Level " + level + " complete.";
      next.textContent = "Next level →";
    }
    render();
  }
  function render() {
    levelText.textContent = "LEVEL " + String(level).padStart(2, "0");
    movesText.textContent = "MOVES " + moves;
    hint.textContent = showing ? "Hide hint" : "Show hint";
    hint.disabled = won;
    hint.style.opacity = won ? 0.5 : 1;
    timer();
    draw({
      ctx,
      board,
      cols,
      exit,
      cells,
      trail,
      player,
      hints: showing ? route(cells, player, exit) : [],
      gold,
      mint,
    });
  }
  const keys = {
    arrowup: "up",
    w: "up",
    arrowdown: "down",
    s: "down",
    arrowleft: "left",
    a: "left",
    arrowright: "right",
    d: "right",
  };
  function onKey(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const direction = keys[event.key.toLowerCase()];
    if (direction) {
      event.preventDefault();
      move(direction);
    }
    if (won && event.key === "Enter" && event.target === document.body)
      next.click();
  }
  window.addEventListener("keydown", onKey);
  let origin;
  board.onpointerdown = (e) => {
    board.setPointerCapture(e.pointerId);
    origin = e;
  };
  board.onpointermove = (e) => {
    if (!origin || origin.pointerId !== e.pointerId) return;
    const dx = e.clientX - origin.clientX,
      dy = e.clientY - origin.clientY;
    if (
      Math.max(Math.abs(dx), Math.abs(dy)) <
      (board.clientWidth / cols) * 0.75
    )
      return;
    move(
      Math.abs(dx) > Math.abs(dy)
        ? dx > 0
          ? "right"
          : "left"
        : dy > 0
          ? "down"
          : "up",
    );
    origin = e;
  };
  board.onlostpointercapture = () => (origin = null);
  generate(1);
  return () => {
    clearInterval(interval);
    window.removeEventListener("keydown", onKey);
    root.replaceChildren();
  };
}
