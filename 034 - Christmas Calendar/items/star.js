function drawStar(ctx, x, y, size, hue) {
  //   const top = y - size / 2;
  //   const left = x - size / 2;
  //   ctx.strokeRect(top, left, size, size);

  const OuterRadius = size / 2;
  const innerRadius = OuterRadius / 2;
  const pointCount = 10;

  ctx.beginPath();
  for (let i = 0; i < pointCount; i++) {
    const angle = (i / pointCount) * Math.PI * 2;
    const radius = i % 2 === 0 ? OuterRadius : innerRadius;
    const surfaceX = x + Math.sin(angle) * radius;
    const surfaceY = y - Math.cos(angle) * radius;
    ctx.lineTo(surfaceX, surfaceY);
  }
  ctx.fillStyle = color.normal(hue);
  ctx.fill();
}
