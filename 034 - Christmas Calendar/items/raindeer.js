function drawReindeer(ctx, x, y, size, hue) {
//   const top = y - size / 2;
//   const left = x - size / 2;
//   ctx.strokeRect(left, top, size, size);

  drawSnowFlake(ctx, x, y - size * 0.05, size, hue, [0, 0, 0, 0, 1, 1]);

  const headRadius = size * 0.2;
  draw.circle(ctx, x, y, headRadius, {
    fillStyle: color.normal(hue),
    strokeStyle: color.dark(hue),
    lineWidth: 2,
  });

  const eye = {
    radius: size * 0.05,
    xOffset: size * 0.1,
    yOffset: y - size * 0.05,
  };

  draw.circle(ctx, x - eye.xOffset, eye.yOffset, eye.radius, {
    fillStyle: color.darkest(hue),
  });
  draw.circle(ctx, x + eye.xOffset, eye.yOffset, eye.radius, {
    fillStyle: color.darkest(hue),
  });

  const snout = {
    x,
    y: y + size * 0.25,
    xRadius: size * 0.3,
    yRadius: size * 0.25,
  };

  draw.ellipse(ctx, snout.x, snout.y, snout.xRadius, snout.yRadius, {
    fillStyle: color.lightness(hue),
  });

  draw.circle(ctx, x, y + size * 0.15, size * 0.08, {
    fillStyle: 'red',
  })
}
