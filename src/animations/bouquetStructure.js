
export function createStem({
  startX,
  startY,
  endX,
  endY,
  curve = 0,
  segments = 100,
  particlesPerSegment = 3,
}) {
  const particles = [];
  const lines = [];

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;

    // Create a gently curved stem
    const x =
      (1 - t) * startX +
      t * endX +
      curve * Math.sin(t * Math.PI);

    const y = (1 - t) * startY + t * endY;

    for (let j = 0; j < particlesPerSegment; j++) {
      const offset = (j - (particlesPerSegment - 1) / 2) * 1.8;

      particles.push({
        x: x + offset,
        y,
        alpha: 0.45 + Math.sin(t * Math.PI) * 0.25,
      });

      if (i > 0) {
        const previous =
          (i - 1) * particlesPerSegment + j;

        const current =
          i * particlesPerSegment + j;

        lines.push([previous, current]);
      }
    }
  }

  return { particles, lines };
}


export function createLeaf({
  startX,
  startY,
  endX,
  endY,
  width = 24,
  curve = 12,
  rows = 30,
  columns = 10,
}) {
  const particles = [];
  const lines = [];

  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.sqrt(dx * dx + dy * dy);

  // Direction perpendicular to the leaf
  const normalX = -dy / length;
  const normalY = dx / length;

  for (let row = 0; row <= rows; row++) {
    const t = row / rows;

    // Leaf gradually widens and narrows
    const leafWidth = width * Math.pow(Math.sin(t * Math.PI), 0.65);

    // Curved central vein
    const centerX =
      startX + dx * t + curve * Math.sin(t * Math.PI) * normalX;

    const centerY =
      startY + dy * t + curve * Math.sin(t * Math.PI) * normalY;

    for (let column = 0; column <= columns; column++) {
      const v = (column / columns) * 2 - 1;

      const x = centerX + normalX * leafWidth * v;
      const y = centerY + normalY * leafWidth * v;

      particles.push({
        x,
        y,
        alpha: 0.35 + (1 - Math.abs(v)) * 0.4,
      });

      const current = row * (columns + 1) + column;

      // Connect particles across the leaf
      if (column < columns) {
        lines.push([current, current + 1]);
      }

      // Connect particles along the leaf
      if (row < rows) {
        lines.push([current, current + columns + 1]);
      }
    }
  }

  return { particles, lines };
}



