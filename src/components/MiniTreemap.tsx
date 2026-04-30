'use client';

interface MiniTreemapProps {
  topics: Array<{ name: string; percentage: string }>;
  colorPalette: Array<{ parent: string; child: string; grandchild: string; bg: string }>;
  width?: number;
  height?: number;
}

export function MiniTreemap({ topics, colorPalette, width = 120, height = 120 }: MiniTreemapProps) {
  // Squarified treemap algorithm
  const calculateLayout = () => {
    const totalValue = topics.reduce((sum, topic) => sum + parseFloat(topic.percentage), 0);
    const normalized = topics.map(t => parseFloat(t.percentage) / totalValue);

    const rects: Array<{ x: number; y: number; width: number; height: number; color: string }> = [];

    const squarify = (
      values: number[],
      x: number,
      y: number,
      w: number,
      h: number
    ) => {
      if (values.length === 0) return;
      if (values.length === 1) {
        rects.push({
          x,
          y,
          width: w,
          height: h,
          color: colorPalette[rects.length % colorPalette.length].parent,
        });
        return;
      }

      const total = values.reduce((a, b) => a + b, 0);
      const vertical = h > w;

      if (vertical) {
        const first = values[0];
        const firstHeight = (first / total) * h;
        rects.push({
          x,
          y,
          width: w,
          height: firstHeight,
          color: colorPalette[rects.length % colorPalette.length].parent,
        });
        squarify(values.slice(1), x, y + firstHeight, w, h - firstHeight);
      } else {
        const first = values[0];
        const firstWidth = (first / total) * w;
        rects.push({
          x,
          y,
          width: firstWidth,
          height: h,
          color: colorPalette[rects.length % colorPalette.length].parent,
        });
        squarify(values.slice(1), x + firstWidth, y, w - firstWidth, h);
      }
    };

    squarify(normalized, 0, 0, width, height);
    return rects;
  };

  const rects = calculateLayout();

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      {rects.map((rect, index) => (
        <rect
          key={index}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          fill={rect.color}
        />
      ))}
    </svg>
  );
}
