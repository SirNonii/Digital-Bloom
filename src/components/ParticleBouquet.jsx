import { useEffect, useRef } from "react";
import { createFlowerMesh } from "../animations/flowerParticles";
import { createStem, createLeaf } from "../animations/bouquetStructure";

function ParticleBouquet({ onComplete }) {
  const canvasRef = useRef(null);

  const getGrowingStem = (stem, progress) => {
    if (progress <= 0) {
      return { particles: [], lines: [] };
    }

    const totalParticles = stem.particles.length;
    const startIndex = Math.floor((1 - progress) * 100) * 3;

    const particles = stem.particles.slice(startIndex);

    const lines = stem.lines
      .filter(([start, end]) => start >= startIndex && end >= startIndex)
      .map(([start, end]) => [start - startIndex, end - startIndex]);

    return { particles, lines };
  };

  const getGrowingLeaf = (leaf, progress) => {
    const columns = 10;
    const rows = 30;

    const visibleRows = Math.floor(rows * progress);
    const visibleParticles = (visibleRows + 1) * (columns + 1);

    return {
      particles: leaf.particles.slice(0, visibleParticles),
      lines: leaf.lines.filter(
        ([start, end]) => start < visibleParticles && end < visibleParticles,
      ),
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const width = 600;
    const height = 750;

    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const flowerSettings = [
      {
        centerX: 300,
        centerY: 245,
        petalCount: 7,
        length: 115,
        width: 54,
        delay: 1800,
      },
      {
        centerX: 195,
        centerY: 335,
        petalCount: 7,
        length: 80,
        width: 38,
        delay: 2900,
      },
      {
        centerX: 405,
        centerY: 335,
        petalCount: 7,
        length: 80,
        width: 38,
        delay: 4000,
      },
    ];

    // Create the three bouquet stems
    const stems = [
      createStem({
        startX: 300,
        startY: 340,
        endX: 300,
        endY: 680,
        curve: -25,
      }),

      createStem({
        startX: 195,
        startY: 400,
        endX: 280,
        endY: 680,
        curve: 30,
      }),

      createStem({
        startX: 405,
        startY: 400,
        endX: 320,
        endY: 680,
        curve: -30,
      }),
    ];

    // Create particle leaves along the stems
    const leaves = [
      createLeaf({
        startX: 255,
        startY: 520,
        endX: 185,
        endY: 480,
        width: 12,
        curve: 8,
      }),

      createLeaf({
        startX: 280,
        startY: 565,
        endX: 355,
        endY: 515,
        width: 14,
        curve: -8,
      }),

      createLeaf({
        startX: 340,
        startY: 535,
        endX: 415,
        endY: 490,
        width: 11,
        curve: -7,
      }),

      createLeaf({
        startX: 270,
        startY: 610,
        endX: 205,
        endY: 570,
        width: 11,
        curve: 7,
      }),
    ];

    const startTime = performance.now();
    let animationFrame;
    const bloomDuration = 2200;

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;

      ctx.clearRect(0, 0, width, height);

      // Animate stems from bottom to top
      stems.forEach((stem, index) => {
        // Each stem starts slightly after the previous one
        const stemElapsed = elapsed - index * 200;

        const stemProgress = Math.min(1, Math.max(0, stemElapsed / 1800));

        const growingStem = getGrowingStem(stem, stemProgress);

        // Draw visible stem connections
        growingStem.lines.forEach(([start, end]) => {
          const a = growingStem.particles[start];
          const b = growingStem.particles[end];

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = "rgba(235, 235, 235, 0.4)";
          ctx.lineWidth = 0.6;
          ctx.stroke();
        });

        // Draw visible stem particles
        growingStem.particles.forEach((point) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 0.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(235, 235, 235, ${point.alpha})`;
          ctx.fill();
        });
      });

      // Animate leaves as the stems grow
      const leafSettings = [
        { delay: 850, duration: 550 },
        { delay: 1100, duration: 550 },
        { delay: 1250, duration: 550 },
        { delay: 1500, duration: 550 },
      ];

      leaves.forEach((leaf, index) => {
        const settings = leafSettings[index];

        const rawProgress = Math.min(
          1,
          Math.max(0, (elapsed - settings.delay) / settings.duration),
        );

        // Smooth leaf growth
        const leafProgress = 1 - Math.pow(1 - rawProgress, 3);

        if (rawProgress <= 0) return;

        const growingLeaf = getGrowingLeaf(leaf, leafProgress);

        // Draw leaf mesh
        growingLeaf.lines.forEach(([start, end]) => {
          const a = growingLeaf.particles[start];
          const b = growingLeaf.particles[end];

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = "rgba(235, 235, 235, 0.32)";
          ctx.lineWidth = 0.5;
          ctx.stroke();
        });

        // Draw leaf particles
        growingLeaf.particles.forEach((point) => {
          ctx.beginPath();
          ctx.arc(point.x, point.y, 0.65, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${point.alpha})`;
          ctx.fill();
        });
      });

      // Animate each flower
      flowerSettings.forEach((settings) => {
        const rawProgress = Math.min(
          1,
          Math.max(0, (elapsed - settings.delay) / bloomDuration),
        );

        // Smooth opening movement
        const bloom = 1 - Math.pow(1 - rawProgress, 3);

        if (rawProgress <= 0) return;

        const flower = createFlowerMesh({
          ...settings,
          bloom,
        });

        // Draw flower mesh
        flower.lines.forEach(([start, end]) => {
          const a = flower.vertices[start];
          const b = flower.vertices[end];

          const depth = (a.z + b.z) / 2;
          const brightness = 0.22 + (depth / 52) * 0.35;

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(235, 235, 235, ${brightness})`;
          ctx.lineWidth = 0.55;
          ctx.stroke();
        });

        // Draw flower particles
        flower.vertices.forEach((point) => {
          const depth = point.z / 52;
          const radius = 0.65 + depth * 0.35;
          const brightness = Math.min(1, point.alpha + depth * 0.15);

          ctx.beginPath();
          ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
          ctx.fill();
        });

        // Draw the flower centre
        for (let ring = 1; ring <= 12; ring++) {
          const radius = ring * 2.2 * bloom;
          const points = ring * 12;

          for (let i = 0; i < points; i++) {
            const angle = (i / points) * Math.PI * 2;

            const x = settings.centerX + Math.cos(angle) * radius;
            const y = settings.centerY + Math.sin(angle) * radius;

            ctx.beginPath();
            ctx.arc(x, y, 0.8 * bloom, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(235, 235, 235, ${(0.55 - ring * 0.025) * bloom})`;
            ctx.fill();
          }
        }
      });

      if (elapsed < 4000 + bloomDuration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        onComplete?.();
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

export default ParticleBouquet;
