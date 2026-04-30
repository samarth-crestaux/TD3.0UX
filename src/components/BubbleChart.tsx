'use client';

import { Box, Text } from '@mantine/core';
import { useEffect, useRef, useState } from 'react';

interface BubbleChartProps {
  topics: Array<{ name: string; percentage: string }>;
  childTopics?: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>>;
  onBubbleClick?: (topicName: string) => void;
  colorPalette: Array<{ parent: string; child: string; grandchild: string; bg: string }>;
  drilledDownTopic?: string | null;
  onDrillDown?: (topicName: string) => void;
  onBackClick?: () => void;
}

interface Bubble {
  id: string;
  name: string;
  value: number;
  percentage: string;
  color: string;
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  isDrilledDown: boolean;
  isOtherBubble: boolean;
  parentId?: string;
  isChild?: boolean;
}

export function BubbleChart({ topics, childTopics = {}, onBubbleClick, colorPalette, drilledDownTopic, onDrillDown, onBackClick }: BubbleChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [hoveredBubble, setHoveredBubble] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 1200, height: 600 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const width = dimensions.width;
  const height = dimensions.height;

  useEffect(() => {
    if (width === 0 || height === 0) return;

    console.log('BubbleChart - topics:', topics);
    console.log('BubbleChart - childTopics:', childTopics);

    const newBubbles: Bubble[] = [];
    const centerX = width / 2;
    const centerY = height / 2;

    // Calculate parent bubble sizes based on percentage
    const parentBubbles = topics.map((topic, index) => {
      const colors = colorPalette[index % colorPalette.length];
      const value = parseFloat(topic.percentage);
      const isDrilledDown = drilledDownTopic === topic.name;
      const isOtherBubble = !!drilledDownTopic && !isDrilledDown;

      let radius;
      if (isDrilledDown) {
        radius = Math.min(width, height) * 0.32; // Large center bubble
      } else if (drilledDownTopic) {
        radius = Math.sqrt(value) * 12 + 60; // Normal size when others are zoomed
      } else {
        radius = Math.sqrt(value) * 12 + 60; // Normal size
      }

      return {
        id: topic.name,
        name: topic.name,
        value,
        percentage: topic.percentage,
        color: colors.parent,
        radius,
        isDrilledDown,
        isOtherBubble,
        colors,
      };
    });

    // Position bubbles
    const positioned: Array<{ x: number; y: number; radius: number; id: string }> = [];

    parentBubbles.forEach((bubble, i) => {
      let x, y;
      let placed = false;

      if (bubble.isDrilledDown) {
        // Center the drilled-down bubble
        x = centerX;
        y = centerY;
        placed = true;
      } else if (drilledDownTopic) {
        // Push other bubbles to edges
        const otherBubbles = parentBubbles.filter(b => !b.isDrilledDown);
        const myIndex = otherBubbles.findIndex(b => b.id === bubble.id);
        const angle = (myIndex * Math.PI * 2) / otherBubbles.length;
        const distance = Math.min(width, height) * 0.52;
        x = centerX + Math.cos(angle) * distance;
        y = centerY + Math.sin(angle) * distance;
        placed = true;
      } else {
        // Normal circle packing
        let attempts = 0;
        while (!placed && attempts < 1000) {
          const angle = (attempts * 0.5) % (Math.PI * 2);
          const distance = Math.sqrt(attempts) * 15;
          x = centerX + Math.cos(angle) * distance;
          y = centerY + Math.sin(angle) * distance;

          let collision = false;
          for (const other of positioned) {
            const dx = x - other.x;
            const dy = y - other.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < bubble.radius + other.radius + 5) {
              collision = true;
              break;
            }
          }

          if (!collision) {
            placed = true;
          }
          attempts++;
        }
      }

      if (placed) {
        positioned.push({ x: x!, y: y!, radius: bubble.radius, id: bubble.id });
      }

      // Add parent bubble
      newBubbles.push({
        id: bubble.id,
        name: bubble.name,
        value: bubble.value,
        percentage: bubble.percentage,
        color: bubble.color,
        x: positioned[positioned.length - 1].x,
        y: positioned[positioned.length - 1].y,
        radius: bubble.radius,
        vx: 0,
        vy: 0,
        isDrilledDown: bubble.isDrilledDown,
        isOtherBubble: bubble.isOtherBubble,
        isChild: false,
      });

      if (placed) {
        const pos = positioned[positioned.length - 1];

        // Add child bubbles packed inside parent
        if (childTopics[bubble.name]) {
          const children = childTopics[bubble.name];
          const childRadius = bubble.isDrilledDown ? bubble.radius * 0.28 : bubble.radius * 0.18;

          // Simple circular arrangement for children
          const numChildren = children.length;
          const angleStep = (Math.PI * 2) / numChildren;
          const distance = bubble.radius * 0.5;

          children.forEach((child, childIndex) => {
            const childValue = parseFloat(child.percentage);
            const angle = childIndex * angleStep;
            const childX = pos.x + Math.cos(angle) * distance;
            const childY = pos.y + Math.sin(angle) * distance;

            newBubbles.push({
              id: `${bubble.name}-${child.name}`,
              name: child.name,
              value: childValue,
              percentage: child.percentage,
              color: bubble.colors.child,
              x: childX,
              y: childY,
              radius: childRadius,
              vx: 0,
              vy: 0,
              isDrilledDown: false,
              isOtherBubble: false,
              parentId: bubble.name,
              isChild: true,
            });
          });
        }
      }
    });

    console.log('Total bubbles created:', newBubbles.length);
    console.log('Child bubbles:', newBubbles.filter(b => b.isChild).length);
    setBubbles(newBubbles);
  }, [topics, colorPalette, drilledDownTopic, childTopics, width, height]);


  const handleBubbleClick = (bubble: Bubble) => {
    if (bubble.isOtherBubble || bubble.isChild) return;

    if (!drilledDownTopic) {
      onDrillDown?.(bubble.name);
    } else {
      onBubbleClick?.(bubble.name);
    }
  };

  return (
    <Box
      ref={containerRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: 'transparent',
      }}
    >
      {/* Back button when drilled down */}
      {drilledDownTopic && onBackClick && (
        <Box
          onClick={onBackClick}
          style={{
            position: 'absolute',
            top: 16,
            left: 16,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '0 8px',
            backgroundColor: 'white',
            borderRadius: 9999,
            border: '1px solid #dee5eb',
            cursor: 'pointer',
            height: 30,
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M10.5 9.91667L7 6.41667L10.5 2.91667M7 2.91667L3.5 6.41667L7 9.91667" stroke="#205ae3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <Text size="12px" fw={550} c="#205ae3" style={{ fontFamily: 'Inter, sans-serif', lineHeight: '1.55' }}>
            Go back a level
          </Text>
        </Box>
      )}

      <svg
        ref={svgRef}
        width={width}
        height={height}
        style={{ display: 'block', margin: '0 auto' }}
      >
        {/* Render parent bubbles first */}
        {bubbles.filter(b => !b.isChild).map((bubble) => (
          <g key={bubble.id}>
            <circle
              cx={bubble.x}
              cy={bubble.y}
              r={bubble.radius}
              fill={bubble.color}
              fillOpacity={bubble.isOtherBubble ? 1 : 1}
              stroke={bubble.isDrilledDown ? '#205ae3' : hoveredBubble === bubble.id && !bubble.isOtherBubble ? '#205ae3' : 'none'}
              strokeWidth={bubble.isDrilledDown ? 4 : hoveredBubble === bubble.id ? 3 : 0}
              style={{
                cursor: bubble.isOtherBubble ? 'default' : 'pointer',
                transition: 'stroke 0.2s',
              }}
              onClick={() => handleBubbleClick(bubble)}
              onMouseEnter={() => setHoveredBubble(bubble.id)}
              onMouseLeave={() => setHoveredBubble(null)}
            />
          </g>
        ))}

        {/* Render child bubbles on top of parents */}
        {bubbles.filter(b => b.isChild).map((bubble) => (
          <circle
            key={bubble.id}
            cx={bubble.x}
            cy={bubble.y}
            r={bubble.radius}
            fill={bubble.color}
            fillOpacity={1}
            stroke="none"
          />
        ))}

        {/* Render labels on top */}
        {bubbles.filter(b => !b.isChild).map((bubble) => (
          <text
            key={`label-${bubble.id}`}
            x={bubble.x}
            y={bubble.y}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="#25252a"
            fontSize="12px"
            fontWeight="550"
            fontFamily="Inter, sans-serif"
            pointerEvents="none"
            style={{
              userSelect: 'none',
            }}
          >
            {bubble.name}
          </text>
        ))}
      </svg>
    </Box>
  );
}
