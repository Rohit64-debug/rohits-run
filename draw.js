export function draw({
  ctx,
  board,
  cols,
  exit,
  cells,
  trail,
  player,
  hints,
  gold,
  mint,
}) {
  const x = (i) => 30 + (i % cols) * 40;
  const y = (i) => 30 + Math.floor(i / cols) * 40;
  ctx.fillStyle = "#101930";
  ctx.fillRect(0, 0, board.width, board.height);
  ctx.beginPath();
  for (let i = 0; i <= exit; i++) {
    const a = x(i) - 20,
      b = y(i) - 20;
    if (!cells[i].includes(i - cols)) {
      ctx.moveTo(a, b);
      ctx.lineTo(a + 40, b);
    }
    if (!cells[i].includes(i - 1)) {
      ctx.moveTo(a, b);
      ctx.lineTo(a, b + 40);
    }
  }
  ctx.moveTo(10, y(exit) + 20);
  ctx.lineTo(x(exit) + 20, y(exit) + 20);
  ctx.lineTo(x(exit) + 20, 10);
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#263c64";
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#698ac0";
  ctx.stroke();
  function dot(i, radius, color) {
    ctx.beginPath();
    ctx.arc(x(i), y(i), radius, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
  }
  for (const i of trail) dot(i, 3, "#378c8a");
  for (const i of hints) dot(i, 5, gold);
  ctx.shadowBlur = 24;
  ctx.shadowColor = gold;
  dot(exit, 15, gold);
  dot(exit, 11, "#583e29");
  ctx.fillStyle = gold;
  ctx.save();
  ctx.translate(x(exit), y(exit));
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-4, -4, 8, 8);
  ctx.restore();
  ctx.shadowColor = mint;
  const a = x(player),
    b = y(player);
  ctx.fillStyle = mint;
  ctx.beginPath();
  ctx.arc(a, b - 1, 12, Math.PI, 2 * Math.PI);
  ctx.lineTo(a + 12, b + 12);
  for (let d = 8; d >= -8; d -= 8) {
    ctx.lineTo(a + d, b + 8);
    ctx.lineTo(a + d - 4, b + 12);
  }
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#092337";
  for (const d of [-6, 2]) ctx.fillRect(a + d, b - 4, 4, 6);
}
