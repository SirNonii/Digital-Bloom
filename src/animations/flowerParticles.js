export function createFlowerMesh({
  centerX = 300,
  centerY = 260,
  petalCount = 6,
  length = 125,
  width = 42,
  rows = 28,
  columns = 18,
  bloom = 1,
} = {}) {
  const vertices = [];
  const lines = [];

  for (let petal = 0; petal < petalCount; petal++) {
    const angle = (petal / petalCount) * Math.PI * 2;

    const petalDepth = Math.sin(petal * 2.4) * 9;
    const petalLengthVariation = 1 + Math.sin(petal * 1.7) * 0.06;

    const startIndex = vertices.length;

    for (let row = 0; row <= rows; row++) {
      const u = row / rows;

      for (let column = 0; column <= columns; column++) {
        const v = (column / columns) * 2 - 1;

        // Petal gradually expands from its base
        const expansion = Math.pow(Math.sin(u * Math.PI * 0.5), 0.7);

        // Keep the outer end broad and rounded
        const petalLength =
          length *
          petalLengthVariation * bloom *
          expansion *
          (0.92 + 0.08 * Math.cos(v * Math.PI * 0.5));

        const petalWidth =
          width * bloom * expansion * (0.9 + 0.1 * Math.cos(v * Math.PI));

        // Give each petal a more natural, flowing surface
        const height =
          28 * Math.sin(u * Math.PI) +
          22 * (1 - v * v) * expansion +
          8 * Math.sin(u * Math.PI * 2) * Math.abs(v);
        petalDepth * expansion;

        const localX = petalLength;
        const localY = v * petalWidth;

        // Rotate around the flower centre
        const rotatedX = localX * Math.cos(angle) - localY * Math.sin(angle);

        const rotatedY = localX * Math.sin(angle) + localY * Math.cos(angle);

        vertices.push({
          x: centerX + rotatedX,
          y: centerY + rotatedY - height,
          z: height,
          alpha: 0.45 + (1 - Math.abs(v)) * 0.45,
        });
      }
    }

    const stride = columns + 1;

    // Connect the mesh points
    for (let row = 0; row <= rows; row++) {
      for (let column = 0; column <= columns; column++) {
        const current = startIndex + row * stride + column;

        if (column < columns) {
          lines.push([current, current + 1]);
        }

        if (row < rows) {
          lines.push([current, current + stride]);
        }
      }
    }
  }

  return { vertices, lines };
}
