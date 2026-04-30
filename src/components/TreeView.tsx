'use client';

import { Box, Text, Checkbox, Menu, Tooltip } from '@mantine/core';
import { IconTextSize, IconCircleMinus, IconInfoCircle } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { Navigation } from './Navigation';
import { TopicHeader } from './TopicHeader';
import { TopicToolbar } from './TopicToolbar';
import { ViewToolbar, type OverlayType } from './ViewToolbar';
import { RightPanel } from './RightPanel';
import { SplitModal } from './SplitModal';
import { MergeModal } from './MergeModal';
import { RenameModal } from './RenameModal';
import { RemoveModal } from './RemoveModal';
import { SuccessToast } from './SuccessToast';
import { ErrorToast } from './ErrorToast';
import { BubbleChart } from './BubbleChart';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface TreeViewProps {
  topicName: string;
  useCase: string;
  dateRange: string;
  accessType: 'private' | 'shared';
  onClose: () => void;
  onEdit?: () => void;
  onSave?: (treeState: any) => void;
  mode?: 'view' | 'edit';
  overlay?: OverlayType;
  onOverlayChange?: (overlay: OverlayType) => void;
  initialTopics?: Array<{ name: string; percentage: string }>;
  initialChildTopics?: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>>;
  initialGrandchildTopics?: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>>;
}

const initialTopics = [
  { name: 'Phone bill support', percentage: '22%' },
  { name: 'iPhone trade in', percentage: '15%' },
  { name: 'Family plan', percentage: '13%' },
  { name: 'Software update', percentage: '12%' },
  { name: 'Samsung device support', percentage: '11%' },
  { name: 'Promotions', percentage: '8%' },
  { name: 'Upgrades', percentage: '7%' },
  { name: 'Retention', percentage: '6%' },
  { name: 'Accessories', percentage: '3%' },
  { name: 'Others', percentage: '3%' },
];

// Crests design token - 15 neutral colors (L1: parent, L2: child, L3: grandchild - very light)
const crestsColors = [
  { parent: '#4E79A7', child: '#A9C3E6', grandchild: '#D4E1F2', bg: '#E8EFF7' },  // 1: blue
  { parent: '#F28E2B', child: '#F9CFA3', grandchild: '#FCE7D1', bg: '#FEF4E8' },  // 2: orange
  { parent: '#E15759', child: '#F4A3A4', grandchild: '#F9D1D2', bg: '#FCE8E8' },  // 3: red
  { parent: '#76B7B2', child: '#BFE3DF', grandchild: '#DFF1EF', bg: '#E8F5F4' },  // 4: teal
  { parent: '#59A14F', child: '#A6D39E', grandchild: '#D3E9CF', bg: '#E8F3E6' },  // 5: green
  { parent: '#EDC948', child: '#F8E7A6', grandchild: '#FBF3D3', bg: '#FDF8E8' },  // 6: yellow
  { parent: '#B07AA1', child: '#D6B7CC', grandchild: '#EADBE5', bg: '#F3EEF1' },  // 7: purple
  { parent: '#FF9DA7', child: '#FFD1D6', grandchild: '#FFE8EA', bg: '#FFF3F5' },  // 8: pink
  { parent: '#9C755F', child: '#D1B8AA', grandchild: '#E8DCD4', bg: '#F1EDE9' },  // 9: brown
  { parent: '#BAB0AC', child: '#E3DDDA', grandchild: '#F1EEED', bg: '#F5F3F2' },  // 10: gray
  { parent: '#86BCB6', child: '#CFE7E3', grandchild: '#E7F3F1', bg: '#EDF7F5' },  // 11: cool teal
  { parent: '#D37295', child: '#EFB6C8', grandchild: '#F7DBE3', bg: '#F9EEF2' },  // 12: rose
  { parent: '#8CD17D', child: '#CFF0C8', grandchild: '#E7F7E3', bg: '#F0FAED' },  // 13: light green
  { parent: '#B6992D', child: '#E3D49A', grandchild: '#F1EACD', bg: '#F7F2E3' },  // 14: mustard
  { parent: '#499894', child: '#A6D3CF', grandchild: '#D3E9E7', bg: '#E6F2F1' },  // 15: deep teal
];

// Sentiment overlay colors (from Figma node 120-2694)
const sentimentColors = [
  { parent: '#f57472', child: '#f4caca', grandchild: '#f9e5e5' },  // Negative (red/pink)
  { parent: '#b0bdc5', child: '#d8dfe3', grandchild: '#eceff1' },  // Neutral (gray)
  { parent: '#91cc95', child: '#c8e6cb', grandchild: '#e4f2e5' },  // Positive (green)
];

// Helper to get sentiment color based on topic index
const getSentimentColor = (index: number, level: 'parent' | 'child' | 'grandchild') => {
  // Map indices to sentiment: 0-3 negative, 4-6 neutral, 7-9 positive (example distribution)
  const sentimentIndex = index <= 3 ? 0 : index <= 6 ? 1 : 2;
  return sentimentColors[sentimentIndex][level];
};

// Assign colors to L1 topics (10 topics get first 10 colors)
const getTopicColor = (index: number, overlay: OverlayType = 'none') => {
  if (overlay === 'sentiment') {
    return {
      parent: getSentimentColor(index, 'parent'),
      child: getSentimentColor(index, 'child'),
      grandchild: getSentimentColor(index, 'grandchild'),
      bg: '#f8f9fa',
    };
  }
  return crestsColors[index % crestsColors.length];
};

// Mock child topics for demonstration (3-5 nodes each, always including "Others")
const childTopics: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>> = {
  'Phone bill support': [
    { name: 'Billing errors', percentage: '35%' },
    { name: 'Payment issues', percentage: '28%' },
    { name: 'Plan charges', percentage: '22%' },
    { name: 'Late fees', percentage: '10%' },
    { name: 'Others', percentage: '5%', isOthers: true },
  ],
  'iPhone trade in': [
    { name: 'Trade-in value', percentage: '42%' },
    { name: 'Device condition', percentage: '35%' },
    { name: 'Process questions', percentage: '20%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Family plan': [
    { name: 'Add member', percentage: '40%' },
    { name: 'Pricing', percentage: '32%' },
    { name: 'Features', percentage: '25%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Software update': [
    { name: 'iOS updates', percentage: '45%' },
    { name: 'Android updates', percentage: '38%' },
    { name: 'Update issues', percentage: '14%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Samsung device support': [
    { name: 'Galaxy issues', percentage: '50%' },
    { name: 'Setup help', percentage: '30%' },
    { name: 'Warranty', percentage: '17%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Promotions': [
    { name: 'Seasonal deals', percentage: '38%' },
    { name: 'New customer offers', percentage: '35%' },
    { name: 'Loyalty rewards', percentage: '24%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Upgrades': [
    { name: 'Device upgrades', percentage: '48%' },
    { name: 'Plan upgrades', percentage: '32%' },
    { name: 'Eligibility', percentage: '17%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
};

// L3 child topics (grandchildren) for L2 nodes
const grandchildTopics: Record<string, Array<{ name: string; percentage: string; isOthers?: boolean }>> = {
  'Billing errors': [
    { name: 'Incorrect charges', percentage: '45%' },
    { name: 'Double billing', percentage: '30%' },
    { name: 'Missing credits', percentage: '22%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Payment issues': [
    { name: 'Failed payment', percentage: '40%' },
    { name: 'Card declined', percentage: '35%' },
    { name: 'Autopay setup', percentage: '22%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Plan charges': [
    { name: 'Line charges', percentage: '50%' },
    { name: 'Data overage', percentage: '30%' },
    { name: 'Feature fees', percentage: '17%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'Late fees': [
    { name: 'Fee removal', percentage: '55%' },
    { name: 'Payment extension', percentage: '40%' },
    { name: 'Others', percentage: '5%', isOthers: true },
  ],
  'Seasonal deals': [
    { name: 'Holiday offers', percentage: '50%' },
    { name: 'Back to school', percentage: '35%' },
    { name: 'Summer promo', percentage: '12%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
  'New customer offers': [
    { name: 'Welcome discount', percentage: '45%' },
    { name: 'Free trial', percentage: '40%' },
    { name: 'Referral bonus', percentage: '12%' },
    { name: 'Others', percentage: '3%', isOthers: true },
  ],
};

export function TreeView({ topicName, useCase, dateRange, accessType, onClose, onEdit, onSave, mode = 'edit', overlay = 'none', onOverlayChange, initialTopics: propInitialTopics, initialChildTopics: propInitialChildTopics, initialGrandchildTopics: propInitialGrandchildTopics }: TreeViewProps) {
  const [topics, setTopics] = useState(propInitialTopics || initialTopics);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [hoveredTile, setHoveredTile] = useState<string | null>(null);
  const [splitModalOpened, setSplitModalOpened] = useState(false);
  const [mergeModalOpened, setMergeModalOpened] = useState(false);
  const [renameModalOpened, setRenameModalOpened] = useState(false);
  const [removeModalOpened, setRemoveModalOpened] = useState(false);
  const [isLoadingSplit, setIsLoadingSplit] = useState(false);
  const [isLoadingMerge, setIsLoadingMerge] = useState(false);
  const [isLoadingRename, setIsLoadingRename] = useState(false);
  const [isLoadingRemove, setIsLoadingRemove] = useState(false);
  const [splitTopics, setSplitTopics] = useState<string[]>([]); // L1 splits
  const [splitL2Topics, setSplitL2Topics] = useState<string[]>([]); // L2 splits
  const [drilledDownTopic, setDrilledDownTopic] = useState<string | null>(null); // L1 drill-down
  const [drilledDownL2Topic, setDrilledDownL2Topic] = useState<string | null>(null); // L2 drill-down
  // For new topics (no propInitialChildTopics), start with empty object - user must split to see children
  const [childTopicsState, setChildTopicsState] = useState(propInitialChildTopics !== undefined ? propInitialChildTopics : {}); // L2 topics state
  const [grandchildTopicsState, setGrandchildTopicsState] = useState(propInitialGrandchildTopics !== undefined ? propInitialGrandchildTopics : {}); // L3 topics state
  const [viewMode, setViewMode] = useState<'treemap' | 'bubble'>('treemap');
  const [leftPanelWidth, setLeftPanelWidth] = useState(326);
  const [isResizingLeft, setIsResizingLeft] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingLeft) return;

      const newWidth = e.clientX - 80; // Subtract navigation width
      if (newWidth >= 250 && newWidth <= 600) {
        setLeftPanelWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizingLeft(false);
    };

    if (isResizingLeft) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizingLeft]);

  const handleTileClick = (tileName: string) => {
    setSelectedTile(tileName);
    setIsPanelOpen(true);
  };

  // Squarified treemap algorithm that fills entire space with no gaps
  const calculateTreemapLayout = (items: Array<{ name: string; percentage: string; isOthers?: boolean }>) => {
    const totalValue = items.reduce((sum, item) => sum + parseFloat(item.percentage), 0);

    // Normalize values
    const normalized = items.map(item => ({
      ...item,
      value: parseFloat(item.percentage) / totalValue
    }));

    // Sort by size (largest first), but keep "Others" for last
    const others = normalized.filter(item => item.name === 'Other' || item.name === 'Others' || item.isOthers);
    const nonOthers = normalized.filter(item => item.name !== 'Other' && item.name !== 'Others' && !item.isOthers);
    const sorted = [...nonOthers.sort((a, b) => b.value - a.value), ...others];

    const layout: Array<{ item: typeof sorted[0]; x: number; y: number; width: number; height: number }> = [];

    // Squarified treemap algorithm
    const squarify = (children: typeof sorted, x: number, y: number, width: number, height: number) => {
      if (children.length === 0) return;

      // Base case: single item
      if (children.length === 1) {
        layout.push({ item: children[0], x, y, width, height });
        return;
      }

      // Calculate the total value of children
      const total = children.reduce((sum, child) => sum + child.value, 0);

      // Determine orientation (horizontal or vertical split)
      const isHorizontal = width >= height;

      // Find the best row to minimize aspect ratio
      let bestRow: typeof sorted = [];
      let bestWorst = Infinity;
      let rowSum = 0;

      for (let i = 0; i < children.length; i++) {
        const row = children.slice(0, i + 1);
        rowSum += children[i].value;

        const rowRatio = rowSum / total;
        const shortEdge = isHorizontal ? height : width;
        const longEdge = isHorizontal ? width * rowRatio : height * rowRatio;

        // Calculate worst aspect ratio in this row
        let worst = 0;
        row.forEach(item => {
          const itemRatio = item.value / rowSum;
          const itemShort = shortEdge;
          const itemLong = longEdge * itemRatio;
          const aspect = Math.max(itemShort / itemLong, itemLong / itemShort);
          worst = Math.max(worst, aspect);
        });

        if (i === 0 || worst < bestWorst) {
          bestWorst = worst;
          bestRow = row;
        } else {
          // Aspect ratio got worse, use previous row
          break;
        }
      }

      // Layout the best row
      const rowSum2 = bestRow.reduce((sum, item) => sum + item.value, 0);
      const rowRatio = rowSum2 / total;

      if (isHorizontal) {
        // Horizontal layout - items stacked vertically in a horizontal slice
        const sliceWidth = width * rowRatio;
        let currentY = y;

        bestRow.forEach(item => {
          const itemHeight = height * (item.value / rowSum2);
          layout.push({
            item,
            x,
            y: currentY,
            width: sliceWidth,
            height: itemHeight
          });
          currentY += itemHeight;
        });

        // Recurse on remaining items
        const remaining = children.slice(bestRow.length);
        if (remaining.length > 0) {
          squarify(remaining, x + sliceWidth, y, width - sliceWidth, height);
        }
      } else {
        // Vertical layout - items arranged horizontally in a vertical slice
        const sliceHeight = height * rowRatio;
        let currentX = x;

        bestRow.forEach(item => {
          const itemWidth = width * (item.value / rowSum2);
          layout.push({
            item,
            x: currentX,
            y,
            width: itemWidth,
            height: sliceHeight
          });
          currentX += itemWidth;
        });

        // Recurse on remaining items
        const remaining = children.slice(bestRow.length);
        if (remaining.length > 0) {
          squarify(remaining, x, y + sliceHeight, width, height - sliceHeight);
        }
      }
    };

    squarify(sorted, 0, 0, 100, 100);
    return layout;
  };

  // Helper function to render a treemap tile with optional children
  const renderTreemapTile = (topicName: string, colorIndex: number, flexSize: number, showChildren: boolean) => {
    const hasChildren = childTopicsState[topicName];
    const colors = getTopicColor(colorIndex, overlay);

    if (showChildren && hasChildren) {
      // Calculate treemap layout for children
      const layout = calculateTreemapLayout(hasChildren);

      // Render parent tile with children inside using treemap layout
      return (
        <Box
          key={topicName}
          onClick={() => handleTileClick(topicName)}
          onMouseEnter={() => setHoveredTile(topicName)}
          onMouseLeave={() => setHoveredTile(null)}
          style={{
            flex: flexSize,
            backgroundColor: colors.parent,
            borderRadius: 8,
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            cursor: 'pointer',
            boxShadow: selectedTile === topicName ? `inset 0 0 0 3px #205ae3` : hoveredTile === topicName ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
            transition: 'box-shadow 0.2s ease',
          }}
        >
          {/* Parent label */}
          <Tooltip
            label={topicName}
            position="top"
            withArrow
            styles={{
              tooltip: {
                backgroundColor: '#212121',
                color: 'white',
                fontSize: 12,
                padding: '6px 8px',
              },
            }}
          >
            <Text size="12px" fw={550} c="#25252a" lh="1.55">
              {topicName}
            </Text>
          </Tooltip>

          {/* Children treemap */}
          <Box style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
            {layout.map((rect) => {
              return (
                <Tooltip
                  key={rect.item.name}
                  label={rect.item.name}
                  position="top"
                  withArrow
                  styles={{
                    tooltip: {
                      backgroundColor: '#212121',
                      color: 'white',
                      fontSize: 12,
                      padding: '6px 8px',
                    },
                  }}
                >
                  <Box
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTileClick(rect.item.name);
                    }}
                    style={{
                      position: 'absolute',
                      left: `${rect.x}%`,
                      top: `${rect.y}%`,
                      width: `calc(${rect.width}% - 3px)`,
                      height: `calc(${rect.height}% - 3px)`,
                      backgroundColor: colors.child,
                      borderRadius: 8,
                      padding: 8,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      overflow: 'hidden',
                    }}
                  >
                    <Text
                      size="12px"
                      fw={550}
                      c="#25252a"
                      lh="1.55"
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {rect.item.name}
                    </Text>
                  </Box>
                </Tooltip>
              );
            })}
          </Box>
        </Box>
      );
    }

    // Render regular tile without children
    return (
      <Tooltip
        key={topicName}
        label={topicName}
        position="top"
        withArrow
        styles={{
          tooltip: {
            backgroundColor: '#212121',
            color: 'white',
            fontSize: 12,
            padding: '6px 8px',
          },
        }}
      >
        <Box
          onClick={() => handleTileClick(topicName)}
          onMouseEnter={() => setHoveredTile(topicName)}
          onMouseLeave={() => setHoveredTile(null)}
          style={{
            flex: flexSize,
            backgroundColor: colors.parent,
            borderRadius: 8,
            padding: 8,
            cursor: 'pointer',
            boxShadow: selectedTile === topicName ? `inset 0 0 0 3px #205ae3` : hoveredTile === topicName ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
            transition: 'box-shadow 0.2s ease, background-color 0.3s ease',
          }}
        >
          <Text size="12px" fw={550} c="#25252a" lh="1.55">
            {topicName}
          </Text>
        </Box>
      </Tooltip>
    );
  };

  const handleSplit = () => {
    if (selectedTopics.length > 0) {
      setSplitModalOpened(true);
    }
  };

  const handleMerge = () => {
    if (selectedTopics.length > 1) {
      setMergeModalOpened(true);
    }
  };

  const handleRename = () => {
    if (selectedTopics.length > 0 && selectedTopics.length <= 5) {
      setRenameModalOpened(true);
    }
  };

  const handleRemove = () => {
    if (selectedTopics.length > 0) {
      setRemoveModalOpened(true);
    }
  };

  const handleSplitConfirm = () => {
    const topicsToSplit = [...selectedTopics];
    const topicCount = topicsToSplit.length;

    // Topics that cannot be split (too small, no meaningful sub-topics)
    const unsplittableTopics = ['Accessories', 'Others', 'Retention'];

    // Show loading state on the modal button
    setIsLoadingSplit(true);

    // Simulate API call - After 2 seconds, close modal, show result and update UI
    setTimeout(() => {
      setIsLoadingSplit(false);
      setSplitModalOpened(false);

      // Check if any selected topic cannot be split
      const failedTopics = topicsToSplit.filter(topic => unsplittableTopics.includes(topic));

      if (failedTopics.length > 0) {
        // Failed: Show specific error message for the first failed topic
        const failedTopic = failedTopics[0];
        const errorMessage = `Unable to split topic - ${failedTopic} due to no meaningful split found. All sub-topics were too small.`;

        notifications.show({
          message: (
            <ErrorToast message={errorMessage} />
          ),
          color: 'white',
          autoClose: 5000,
          withCloseButton: true,
          styles: {
            root: {
              backgroundColor: 'white',
              border: 'none',
              boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
              borderRadius: 8,
              padding: 0,
              minWidth: 400,
            },
            description: {
              margin: 0,
              padding: 0,
            },
            closeButton: {
              color: '#25252a',
              width: 18,
              height: 18,
              minWidth: 18,
              minHeight: 18,
              marginRight: 12,
              '&:hover': {
                backgroundColor: 'transparent',
              },
            },
          },
        });

        // Clear selection
        setSelectedTopics([]);
      } else {
        // Success: Update state based on current level
        if (drilledDownTopic) {
          // We're at L2, so update L2 splits and generate grandchildren
          setSplitL2Topics([...splitL2Topics, ...topicsToSplit]);

          // Generate grandchildren for each split L2 topic
          const newGrandchildren = { ...grandchildTopicsState };
          topicsToSplit.forEach(topic => {
            if (!newGrandchildren[topic]) {
              // Use intelligent naming for grandchildren
              newGrandchildren[topic] = generateChildTopicNames(topic);
            }
          });
          setGrandchildTopicsState(newGrandchildren);
        } else {
          // We're at L1, so update L1 splits and generate children
          setSplitTopics([...splitTopics, ...topicsToSplit]);

          // Generate children for each split L1 topic
          const newChildren = { ...childTopicsState };
          topicsToSplit.forEach(topic => {
            if (!newChildren[topic]) {
              // Use intelligent naming for children
              newChildren[topic] = generateChildTopicNames(topic);
            }
          });
          setChildTopicsState(newChildren);
        }

        notifications.show({
          message: (
            <SuccessToast
              message={`${topicCount} topic${topicCount > 1 ? 's' : ''} split successfully`}
            />
          ),
          color: 'white',
          autoClose: 4000,
          withCloseButton: true,
          styles: {
            root: {
              backgroundColor: 'white',
              border: 'none',
              boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
              borderRadius: 8,
              padding: 0,
              minWidth: 400,
            },
            description: {
              margin: 0,
              padding: 0,
            },
            closeButton: {
              color: '#25252a',
              width: 18,
              height: 18,
              minWidth: 18,
              minHeight: 18,
              marginRight: 12,
              '&:hover': {
                backgroundColor: 'transparent',
              },
            },
          },
        });

        setSelectedTopics([]);
      }
    }, 2000);
  };

  const handleMergeConfirm = (mergedName: string) => {
    const topicsToMerge = [...selectedTopics];
    const topicCount = topicsToMerge.length;

    // Show loading state on the modal button
    setIsLoadingMerge(true);

    // Simulate API call - After 2 seconds, close modal, show result and update UI
    setTimeout(() => {
      setIsLoadingMerge(false);
      setMergeModalOpened(false);

      // Update tree structure based on current level
      if (drilledDownL2Topic && drilledDownTopic) {
        // We're at L3 - merge grandchildren
        const currentGrandchildren = grandchildTopicsState[drilledDownL2Topic] || [];
        const remainingGrandchildren = currentGrandchildren.filter(g => !topicsToMerge.includes(g.name));

        // Calculate combined percentage
        const mergedPercentage = topicsToMerge.reduce((sum, topicName) => {
          const topic = currentGrandchildren.find(g => g.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Add merged topic
        const newGrandchildren = [
          { name: mergedName, percentage: `${mergedPercentage.toFixed(2)}%` },
          ...remainingGrandchildren
        ];

        setGrandchildTopicsState({
          ...grandchildTopicsState,
          [drilledDownL2Topic]: newGrandchildren
        });
      } else if (drilledDownTopic && !drilledDownL2Topic) {
        // We're at L2 - merge children
        const currentChildren = childTopicsState[drilledDownTopic] || [];
        const remainingChildren = currentChildren.filter(c => !topicsToMerge.includes(c.name));

        // Calculate combined percentage
        const mergedPercentage = topicsToMerge.reduce((sum, topicName) => {
          const topic = currentChildren.find(c => c.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Add merged topic
        const newChildren = [
          { name: mergedName, percentage: `${mergedPercentage.toFixed(2)}%` },
          ...remainingChildren
        ];

        setChildTopicsState({
          ...childTopicsState,
          [drilledDownTopic]: newChildren
        });

        // Remove merged topics from split state if they were split
        setSplitL2Topics(splitL2Topics.filter(t => !topicsToMerge.includes(t)));
      } else {
        // We're at L1 - merge top-level topics
        const remainingTopics = topics.filter(t => !topicsToMerge.includes(t.name));

        // Calculate combined percentage
        const mergedPercentage = topicsToMerge.reduce((sum, topicName) => {
          const topic = topics.find(t => t.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Add merged topic at the position of the first selected topic
        const firstSelectedIndex = topics.findIndex(t => t.name === topicsToMerge[0]);
        const newTopics = [
          ...remainingTopics.slice(0, firstSelectedIndex),
          { name: mergedName, percentage: `${mergedPercentage.toFixed(2)}%` },
          ...remainingTopics.slice(firstSelectedIndex)
        ];

        setTopics(newTopics);

        // Remove merged topics from split state if they were split
        setSplitTopics(splitTopics.filter(t => !topicsToMerge.includes(t)));
      }

      // Success: Show success toast
      notifications.show({
        message: (
          <SuccessToast
            message={`${topicCount} topics merged successfully into "${mergedName}"`}
          />
        ),
        color: 'white',
        autoClose: 4000,
        withCloseButton: true,
        styles: {
          root: {
            backgroundColor: 'white',
            border: 'none',
            boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
            borderRadius: 8,
            padding: 0,
            minWidth: 400,
          },
          description: {
            margin: 0,
            padding: 0,
          },
          closeButton: {
            color: '#25252a',
            width: 18,
            height: 18,
            minWidth: 18,
            minHeight: 18,
            marginRight: 12,
            '&:hover': {
              backgroundColor: 'transparent',
            },
          },
        },
      });

      setSelectedTopics([]);
    }, 2000);
  };

  const handleRenameConfirm = (renames: Record<string, string>) => {
    const renameCount = Object.keys(renames).length;

    // Show loading state on the modal button
    setIsLoadingRename(true);

    // Simulate API call - After 2 seconds, close modal, show result and update UI
    setTimeout(() => {
      setIsLoadingRename(false);
      setRenameModalOpened(false);

      // Update tree structure based on current level
      if (drilledDownL2Topic && drilledDownTopic) {
        // We're at L3 - rename grandchildren
        const currentGrandchildren = grandchildTopicsState[drilledDownL2Topic] || [];
        const updatedGrandchildren = currentGrandchildren.map(g => {
          if (renames[g.name]) {
            return { ...g, name: renames[g.name] };
          }
          return g;
        });

        setGrandchildTopicsState({
          ...grandchildTopicsState,
          [drilledDownL2Topic]: updatedGrandchildren
        });
      } else if (drilledDownTopic && !drilledDownL2Topic) {
        // We're at L2 - rename children
        const currentChildren = childTopicsState[drilledDownTopic] || [];
        const updatedChildren = currentChildren.map(c => {
          if (renames[c.name]) {
            return { ...c, name: renames[c.name] };
          }
          return c;
        });

        setChildTopicsState({
          ...childTopicsState,
          [drilledDownTopic]: updatedChildren
        });

        // Update split state if renamed topics were split
        const updatedSplitL2Topics = splitL2Topics.map(t => renames[t] || t);
        setSplitL2Topics(updatedSplitL2Topics);
      } else {
        // We're at L1 - rename top-level topics
        const updatedTopics = topics.map(t => {
          if (renames[t.name]) {
            return { ...t, name: renames[t.name] };
          }
          return t;
        });

        setTopics(updatedTopics);

        // Update split state if renamed topics were split
        const updatedSplitTopics = splitTopics.map(t => renames[t] || t);
        setSplitTopics(updatedSplitTopics);
      }

      // Success: Show success toast
      notifications.show({
        message: (
          <SuccessToast
            message={`${renameCount} topic${renameCount > 1 ? 's' : ''} renamed successfully`}
          />
        ),
        color: 'white',
        autoClose: 4000,
        withCloseButton: true,
        styles: {
          root: {
            backgroundColor: 'white',
            border: 'none',
            boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
            borderRadius: 8,
            padding: 0,
            minWidth: 400,
          },
          description: {
            margin: 0,
            padding: 0,
          },
          closeButton: {
            color: '#25252a',
            width: 18,
            height: 18,
            minWidth: 18,
            minHeight: 18,
            marginRight: 12,
            '&:hover': {
              backgroundColor: 'transparent',
            },
          },
        },
      });

      setSelectedTopics([]);
    }, 2000);
  };

  const handleRemoveConfirm = () => {
    const topicsToRemove = [...selectedTopics];
    const topicCount = topicsToRemove.length;

    // Show loading state on the modal button
    setIsLoadingRemove(true);

    // Simulate API call - After 2 seconds, close modal, show result and update UI
    setTimeout(() => {
      setIsLoadingRemove(false);
      setRemoveModalOpened(false);

      // Update tree structure based on current level
      if (drilledDownL2Topic && drilledDownTopic) {
        // We're at L3 - remove grandchildren and add to Others
        const currentGrandchildren = grandchildTopicsState[drilledDownL2Topic] || [];

        // Calculate total percentage to move to Others
        const removedPercentage = topicsToRemove.reduce((sum, topicName) => {
          const topic = currentGrandchildren.find(g => g.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Remove selected topics and update Others
        const updatedGrandchildren = currentGrandchildren
          .filter(g => !topicsToRemove.includes(g.name))
          .map(g => {
            if (g.name === 'Others' || g.isOthers) {
              const currentPercentage = parseFloat(g.percentage);
              return { ...g, percentage: `${(currentPercentage + removedPercentage).toFixed(2)}%` };
            }
            return g;
          });

        setGrandchildTopicsState({
          ...grandchildTopicsState,
          [drilledDownL2Topic]: updatedGrandchildren
        });
      } else if (drilledDownTopic && !drilledDownL2Topic) {
        // We're at L2 - remove children and add to Others
        const currentChildren = childTopicsState[drilledDownTopic] || [];

        // Calculate total percentage to move to Others
        const removedPercentage = topicsToRemove.reduce((sum, topicName) => {
          const topic = currentChildren.find(c => c.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Remove selected topics and update Others
        const updatedChildren = currentChildren
          .filter(c => !topicsToRemove.includes(c.name))
          .map(c => {
            if (c.name === 'Others' || c.isOthers) {
              const currentPercentage = parseFloat(c.percentage);
              return { ...c, percentage: `${(currentPercentage + removedPercentage).toFixed(2)}%` };
            }
            return c;
          });

        setChildTopicsState({
          ...childTopicsState,
          [drilledDownTopic]: updatedChildren
        });

        // Remove from split state if they were split
        setSplitL2Topics(splitL2Topics.filter(t => !topicsToRemove.includes(t)));
      } else {
        // We're at L1 - remove top-level topics and add to Others
        const removedPercentage = topicsToRemove.reduce((sum, topicName) => {
          const topic = topics.find(t => t.name === topicName);
          return sum + (topic ? parseFloat(topic.percentage) : 0);
        }, 0);

        // Remove selected topics and update Others
        const updatedTopics = topics
          .filter(t => !topicsToRemove.includes(t.name))
          .map(t => {
            if (t.name === 'Others') {
              const currentPercentage = parseFloat(t.percentage);
              return { ...t, percentage: `${(currentPercentage + removedPercentage).toFixed(2)}%` };
            }
            return t;
          });

        setTopics(updatedTopics);

        // Remove from split state if they were split
        setSplitTopics(splitTopics.filter(t => !topicsToRemove.includes(t)));
      }

      // Success: Show success toast
      notifications.show({
        message: (
          <SuccessToast
            message={`${topicCount} topic${topicCount > 1 ? 's' : ''} removed successfully`}
          />
        ),
        color: 'white',
        autoClose: 4000,
        withCloseButton: true,
        styles: {
          root: {
            backgroundColor: 'white',
            border: 'none',
            boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
            borderRadius: 8,
            padding: 0,
            minWidth: 400,
          },
          description: {
            margin: 0,
            padding: 0,
          },
          closeButton: {
            color: '#25252a',
            width: 18,
            height: 18,
            minWidth: 18,
            minHeight: 18,
            marginRight: 12,
            '&:hover': {
              backgroundColor: 'transparent',
            },
          },
        },
      });

      setSelectedTopics([]);
    }, 2000);
  };

  // Check if any selected topic is already split
  const hasAlreadySplitTopics = selectedTopics.some(topic => splitTopics.includes(topic));

  // Handle chevron click for drill-down
  const handleChevronClick = (topicName: string) => {
    if (drilledDownTopic && !drilledDownL2Topic) {
      // We're at L2, clicking an L2 chevron to drill to L3
      if (drilledDownL2Topic === topicName) {
        // Already drilled down to L3, go back to L2
        setDrilledDownL2Topic(null);
      } else {
        // Drill down from L2 to L3
        setDrilledDownL2Topic(topicName);
      }
    } else if (drilledDownTopic === topicName) {
      // Already drilled down to L2, go back to L1
      setDrilledDownTopic(null);
      setDrilledDownL2Topic(null);
    } else {
      // Drill down from L1 to L2
      setDrilledDownTopic(topicName);
      setDrilledDownL2Topic(null);
    }
    // Clear selections when changing levels
    setSelectedTopics([]);
    // Close right panel on navigation
    setIsPanelOpen(false);
  };

  // Handle breadcrumb click to go back
  const handleBreadcrumbBack = () => {
    if (drilledDownL2Topic) {
      // Go back from L3 to L2
      setDrilledDownL2Topic(null);
    } else {
      // Go back from L2 to L1
      setDrilledDownTopic(null);
    }
    // Clear selections when going back
    setSelectedTopics([]);
    // Close right panel on navigation
    setIsPanelOpen(false);
  };

  // Generate intelligent child topic names based on parent topic
  const generateChildTopicNames = (parentTopic: string): Array<{ name: string; percentage: string; isOthers?: boolean }> => {
    const lowerParent = parentTopic.toLowerCase();

    // Define contextual subtopics based on common patterns
    if (lowerParent.includes('bill') || lowerParent.includes('billing')) {
      return [
        { name: 'Billing errors', percentage: '35%' },
        { name: 'Payment issues', percentage: '28%' },
        { name: 'Charges inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('trade') || lowerParent.includes('exchange')) {
      return [
        { name: 'Trade-in value', percentage: '35%' },
        { name: 'Device condition', percentage: '28%' },
        { name: 'Process inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('plan') || lowerParent.includes('subscription')) {
      return [
        { name: 'Plan changes', percentage: '35%' },
        { name: 'Pricing inquiry', percentage: '28%' },
        { name: 'Plan features', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('support') || lowerParent.includes('help')) {
      return [
        { name: 'Technical issues', percentage: '35%' },
        { name: 'Account access', percentage: '28%' },
        { name: 'General inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('update') || lowerParent.includes('upgrade')) {
      return [
        { name: 'Installation issues', percentage: '35%' },
        { name: 'Update status', percentage: '28%' },
        { name: 'Version inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('device') || lowerParent.includes('phone') || lowerParent.includes('iphone') || lowerParent.includes('samsung')) {
      return [
        { name: 'Device setup', percentage: '35%' },
        { name: 'Device issues', percentage: '28%' },
        { name: 'Features inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('promo') || lowerParent.includes('discount') || lowerParent.includes('offer')) {
      return [
        { name: 'Eligibility', percentage: '35%' },
        { name: 'Redemption process', percentage: '28%' },
        { name: 'Terms inquiry', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('retention') || lowerParent.includes('cancel')) {
      return [
        { name: 'Account closure', percentage: '35%' },
        { name: 'Retention offers', percentage: '28%' },
        { name: 'Service concerns', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else if (lowerParent.includes('accessor')) {
      return [
        { name: 'Product inquiry', percentage: '35%' },
        { name: 'Compatibility', percentage: '28%' },
        { name: 'Availability', percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    } else {
      // Generic fallback with contextual naming
      return [
        { name: `${parentTopic} - Status`, percentage: '35%' },
        { name: `${parentTopic} - Process`, percentage: '28%' },
        { name: `${parentTopic} - Inquiry`, percentage: '22%' },
        { name: 'Others', percentage: '15%', isOthers: true },
      ];
    }
  };

  // Determine what topics to display based on drill-down state
  // Sort to move "Others" to the bottom
  const sortWithOthersLast = (items: Array<{ name: string; percentage: string; isOthers?: boolean }>) => {
    const others = items.filter(item => item.name === 'Other' || item.name === 'Others' || item.isOthers);
    const nonOthers = items.filter(item => item.name !== 'Other' && item.name !== 'Others' && !item.isOthers);
    return [...nonOthers, ...others];
  };

  const displayTopics = drilledDownL2Topic && grandchildTopicsState[drilledDownL2Topic]
    ? sortWithOthersLast(grandchildTopicsState[drilledDownL2Topic].map(grandchild => ({
        name: grandchild.name,
        percentage: grandchild.percentage,
        isOthers: grandchild.isOthers,
      })))
    : drilledDownTopic && childTopicsState[drilledDownTopic]
    ? sortWithOthersLast(childTopicsState[drilledDownTopic].map(child => ({
        name: child.name,
        percentage: child.percentage,
        isOthers: child.isOthers,
      })))
    : sortWithOthersLast(topics);

  // Handle save
  const handleSave = () => {
    if (onSave) {
      const treeState = {
        topicName,
        useCase,
        dateRange,
        accessType,
        topics,
        childTopics: childTopicsState,
        grandchildTopics: grandchildTopicsState,
        splitTopics,
        splitL2Topics,
      };
      onSave(treeState);
    }
  };

  return (
    <Box style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'white' }}>
      {/* Navigation Sidebar */}
      <Navigation />

      {/* Main Content */}
      <Box style={{ marginLeft: 80, flex: 1, display: 'flex', flexDirection: 'column', height: '100vh' }}>
        {/* Top Section */}
        <Box style={{ backgroundColor: 'white' }}>
          {/* Header */}
          <TopicHeader
            topicName={topicName}
            accessType={accessType}
            useCase={useCase}
            dateRange={dateRange}
            mode={mode}
            onClose={onClose}
            onSave={handleSave}
            onEdit={onEdit}
          />

          {/* Toolbar */}
          {mode === 'view' ? (
            <ViewToolbar
              topicName={topicName}
              drilledDownTopic={drilledDownTopic}
              drilledDownL2Topic={drilledDownL2Topic}
              onBreadcrumbBack={handleBreadcrumbBack}
              onOverlayChange={onOverlayChange}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          ) : (
            <TopicToolbar
              topicName={topicName}
              selectedCount={selectedTopics.length}
              onClearSelection={() => setSelectedTopics([])}
              onSplit={handleSplit}
              onMerge={handleMerge}
              onRename={handleRename}
              onRemove={handleRemove}
              hasAlreadySplitTopics={hasAlreadySplitTopics}
              drilledDownTopic={drilledDownTopic}
              drilledDownL2Topic={drilledDownL2Topic}
              onBreadcrumbBack={handleBreadcrumbBack}
            />
          )}
        </Box>

        {/* Body */}
        <Box style={{ display: 'flex', gap: 8, flex: 1, padding: '0 16px 0 0', overflow: 'hidden' }}>
          {/* Left Sidebar Panel */}
          <Box
            style={{
              minWidth: leftPanelWidth,
              width: leftPanelWidth,
              height: '100%',
              borderRight: '1px solid #dee5eb',
              backgroundColor: 'white',
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
              position: 'relative',
            }}
          >
            {/* Drag handle */}
            <Box
              onMouseDown={(e) => {
                e.preventDefault();
                setIsResizingLeft(true);
              }}
              style={{
                position: 'absolute',
                right: -4,
                top: 0,
                bottom: 0,
                width: 8,
                cursor: 'ew-resize',
                zIndex: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                userSelect: 'none',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(32, 90, 227, 0.05)';
              }}
              onMouseLeave={(e) => {
                if (!isResizingLeft) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <Box
                style={{
                  width: 3,
                  height: 40,
                  backgroundColor: isResizingLeft ? '#205ae3' : '#adb5bd',
                  borderRadius: 2,
                  transition: 'background-color 0.2s ease',
                }}
              />
            </Box>
            <Box style={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
              {displayTopics.map((topic, index) => {
                const isOthersRow = topic.name === 'Others';
                const showHoverState = !isOthersRow && mode === 'edit';
                const isSelected = selectedTopics.includes(topic.name);
                // Check if split at current level
                const isSplit = drilledDownTopic && !drilledDownL2Topic
                  ? splitL2Topics.includes(topic.name)
                  : drilledDownTopic
                  ? false // L3 level - no splits yet
                  : splitTopics.includes(topic.name);
                // Check if topic has children (for showing chevron)
                // Show chevron if the topic has children in the state (from split or initial data)
                const hasChildren = drilledDownTopic && !drilledDownL2Topic
                  ? grandchildTopicsState[topic.name] && grandchildTopicsState[topic.name].length > 0
                  : drilledDownTopic
                  ? false // L3 level - no children
                  : childTopicsState[topic.name] && childTopicsState[topic.name].length > 0;
                const isExpanded = drilledDownTopic && !drilledDownL2Topic
                  ? drilledDownL2Topic === topic.name
                  : drilledDownTopic === topic.name;

                return (
                  <Box
                    key={index}
                    onMouseEnter={() => showHoverState && setHoveredRow(topic.name)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      height: 32,
                      padding: '0 8px',
                      cursor: showHoverState ? 'pointer' : 'default',
                      backgroundColor: isSelected ? 'white' : (showHoverState && hoveredRow === topic.name ? '#f8f9fa' : 'transparent'),
                      transition: 'background-color 0.15s ease',
                    }}
                  >
                    <Box style={{ width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {showHoverState && (hoveredRow === topic.name || isSelected) ? (
                        <Checkbox
                          size="xs"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.currentTarget.checked) {
                              setSelectedTopics([...selectedTopics, topic.name]);
                            } else {
                              setSelectedTopics(selectedTopics.filter((t) => t !== topic.name));
                            }
                          }}
                          styles={{
                            input: {
                              backgroundColor: isSelected ? '#205ae3' : 'white',
                              border: isSelected ? 'none' : '1px solid #dee5eb',
                              borderRadius: 4,
                              cursor: 'pointer',
                              '&:checked': {
                                backgroundColor: '#205ae3',
                                borderColor: '#205ae3',
                              },
                            },
                            icon: {
                              color: 'white',
                            },
                          }}
                        />
                      ) : null}
                    </Box>
                    <Box
                      onClick={() => hasChildren && handleChevronClick(topic.name)}
                      style={{
                        width: 22,
                        height: 22,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: hasChildren ? 'pointer' : 'default',
                        flexShrink: 0,
                        padding: 8,
                        borderRadius: 4,
                        visibility: hasChildren ? 'visible' : 'hidden',
                      }}
                    >
                      {hasChildren && (
                        <Box
                          style={{
                            width: 14,
                            height: 14,
                            overflow: 'clip',
                            position: 'relative',
                            flexShrink: 0,
                            transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                          }}
                        >
                          <Box style={{ position: 'absolute', top: '20.83%', right: '29.17%', bottom: '20.83%', left: '37.5%' }}>
                            <Box style={{ position: 'absolute', inset: 0 }}>
                              <Image
                                src="/caret-right-new.svg"
                                alt=""
                                width={14}
                                height={14}
                                style={{
                                  display: 'block',
                                  maxWidth: 'none',
                                  width: '100%',
                                  height: '100%',
                                }}
                              />
                            </Box>
                          </Box>
                        </Box>
                      )}
                    </Box>
                    <Box style={{ flex: '1 0 0', minWidth: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Text
                        size="12px"
                        fw={550}
                        c="#212121"
                        lh="1.55"
                      >
                        {topic.name}
                      </Text>
                      {isOthersRow && (
                        <Tooltip
                          label="This category cannot be edited or selected"
                          position="top"
                          withArrow
                          styles={{
                            tooltip: {
                              backgroundColor: '#212121',
                              color: 'white',
                              fontSize: 12,
                              padding: '6px 8px',
                            },
                          }}
                        >
                          <Box style={{ display: 'flex', alignItems: 'center' }}>
                            <IconInfoCircle size={14} color="#a1b0b7" stroke={1.5} />
                          </Box>
                        </Tooltip>
                      )}
                    </Box>
                    <Text
                      size="12px"
                      fw={425}
                      c="#5d666f"
                      lh="1.55"
                      style={{ fontFamily: 'var(--font-roboto-mono), monospace', flexShrink: 0 }}
                    >
                      {topic.percentage}
                    </Text>
                    {showHoverState && mode === 'edit' ? (
                      <Menu shadow="md" width={150} position="right-start" offset={4}>
                        <Menu.Target>
                          <Box
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: 16,
                              height: 22,
                              padding: 8,
                              borderRadius: 4,
                              cursor: 'pointer',
                              flexShrink: 0,
                              visibility: hoveredRow === topic.name ? 'visible' : 'hidden',
                            }}
                          >
                            <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
                              <Box style={{ position: 'absolute', inset: '16.67% 45.83%' }}>
                                <Box style={{ position: 'absolute', inset: '-6.25% -50%' }}>
                                  <Image src="/dots-vertical.svg" alt="Menu" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                                </Box>
                              </Box>
                            </Box>
                          </Box>
                        </Menu.Target>

                        <Menu.Dropdown
                          style={{
                            backgroundColor: 'white',
                            borderRadius: 8,
                            padding: 4,
                            boxShadow: '0px 1px 30px 0px rgba(33,33,33,0.13)',
                          }}
                        >
                          <Menu.Item
                            leftSection={<IconTextSize size={16} stroke={1.5} />}
                            style={{
                              padding: '8px 12px',
                              borderRadius: 4,
                              fontSize: 14,
                              fontWeight: 425,
                              color: '#25252a',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTopics([topic.name]);
                              setRenameModalOpened(true);
                            }}
                          >
                            Rename
                          </Menu.Item>
                          <Menu.Item
                            leftSection={<IconCircleMinus size={16} stroke={1.5} />}
                            style={{
                              padding: '8px 12px',
                              borderRadius: 4,
                              fontSize: 14,
                              fontWeight: 425,
                              color: '#25252a',
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedTopics([topic.name]);
                              setRemoveModalOpened(true);
                            }}
                          >
                            Remove
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    ) : (
                      <Box style={{ width: 16, height: 22, flexShrink: 0 }} />
                    )}
                  </Box>
                );
              })}
            </Box>

            {/* Resize Handle */}
            <Box
              style={{
                width: 12,
                height: 24,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'ew-resize',
              }}
            >
              <svg width="24" height="12" viewBox="0 0 24 12" fill="none" style={{ transform: 'rotate(-90deg)' }}>
                <path d="M3 3H21M3 9H21" stroke="#dee5eb" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </Box>
          </Box>

          {/* Visualization Area - Treemap or Bubble Chart */}
          <Box
            style={{
              flex: 1,
              backgroundColor: 'white',
              padding: drilledDownTopic || drilledDownL2Topic ? '8px 0' : 8,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              height: '100%',
            }}
          >
            {viewMode === 'bubble' ? (
              // Bubble Chart View
              <BubbleChart
                topics={drilledDownL2Topic && drilledDownTopic
                  ? grandchildTopicsState[drilledDownL2Topic] || []
                  : drilledDownTopic
                  ? childTopicsState[drilledDownTopic] || []
                  : topics}
                childTopics={drilledDownTopic ? {} : childTopicsState}
                onBubbleClick={handleTileClick}
                colorPalette={crestsColors}
                drilledDownTopic={drilledDownTopic}
                onDrillDown={(name) => {
                  setDrilledDownTopic(name);
                  setSelectedTopics([]);
                  setIsPanelOpen(false);
                }}
                onBackClick={handleBreadcrumbBack}
              />
            ) : (
              // Treemap View
              <>
                {drilledDownL2Topic && drilledDownTopic ? (
              // L3 drilled-down view - show grandchildren
              (() => {
                const topicIndex = topics.findIndex(t => t.name === drilledDownTopic);
                const drillDownColors = getTopicColor(topicIndex, overlay);
                return (
                  <Box
                    style={{
                      backgroundColor: drillDownColors.bg,
                      borderRadius: 8,
                      padding: 8,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    <Box
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <Text size="12px" fw={550} c="#25252a" lh="1.55">
                        {drilledDownL2Topic}
                      </Text>
                      <Box
                        onClick={handleBreadcrumbBack}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          cursor: 'pointer',
                          padding: '2px 8px',
                          borderRadius: 4,
                          backgroundColor: 'white',
                          border: '1px solid #dee5eb',
                          height: 24,
                        }}
                      >
                        <Box style={{ width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Image src="/arrow-back-up.svg" alt="" width={14} height={14} />
                        </Box>
                        <Text size="12px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif' }}>
                          Go back a level
                        </Text>
                      </Box>
                    </Box>
                    <Box style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
                      {grandchildTopicsState[drilledDownL2Topic] && (() => {
                        const layout = calculateTreemapLayout(grandchildTopicsState[drilledDownL2Topic]);

                        return layout.map((rect) => {
                          const grandchild = rect.item;
                          const isOthers = grandchild.isOthers;

                          return (
                            <Tooltip
                              key={grandchild.name}
                              label={grandchild.name}
                              position="top"
                              withArrow
                              styles={{
                                tooltip: {
                                  backgroundColor: '#212121',
                                  color: 'white',
                                  fontSize: 12,
                                  padding: '6px 8px',
                                },
                              }}
                            >
                              <Box
                                onClick={() => handleTileClick(grandchild.name)}
                                onMouseEnter={() => setHoveredTile(grandchild.name)}
                                onMouseLeave={() => setHoveredTile(null)}
                                style={{
                                  position: 'absolute',
                                  left: `${rect.x}%`,
                                  top: `${rect.y}%`,
                                  width: `calc(${rect.width}% - 3px)`,
                                  height: `calc(${rect.height}% - 3px)`,
                                  backgroundColor: drillDownColors.grandchild,
                                  borderRadius: 8,
                                  padding: 8,
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  overflow: 'hidden',
                                  boxShadow: selectedTile === grandchild.name ? `inset 0 0 0 3px #205ae3` : hoveredTile === grandchild.name ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
                                  transition: 'box-shadow 0.2s ease',
                                }}
                              >
                                <Text size="12px" fw={550} c="#25252a" lh="1.55">
                                  {grandchild.name}
                                </Text>
                              </Box>
                            </Tooltip>
                          );
                        });
                      })()}
                    </Box>
                  </Box>
                );
              })()
            ) : drilledDownTopic ? (
              // Drilled-down view - show only children of selected topic
              (() => {
                const topicIndex = topics.findIndex(t => t.name === drilledDownTopic);
                const drillDownColors = getTopicColor(topicIndex, overlay);
                return (
                  <Box
                    style={{
                      backgroundColor: drillDownColors.bg,
                      borderRadius: 8,
                      padding: 8,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    <Box
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                      }}
                    >
                      <Text size="12px" fw={550} c="#25252a" lh="1.55">
                        {drilledDownTopic}
                      </Text>
                      <Box
                        onClick={handleBreadcrumbBack}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          cursor: 'pointer',
                          padding: '2px 8px',
                          borderRadius: 4,
                          backgroundColor: 'white',
                          border: '1px solid #dee5eb',
                          height: 24,
                        }}
                      >
                        <Box style={{ width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Image src="/arrow-back-up.svg" alt="" width={14} height={14} />
                        </Box>
                        <Text size="12px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif' }}>
                          Go back a level
                        </Text>
                      </Box>
                    </Box>
                    <Box style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
                      {childTopicsState[drilledDownTopic] && (() => {
                        const layout = calculateTreemapLayout(childTopicsState[drilledDownTopic]);

                        return layout.map((rect, index) => {
                          const child = rect.item;
                          const isSplit = splitL2Topics.includes(child.name);
                          const isOthers = child.isOthers;
                          const hasGrandchildren = grandchildTopicsState[child.name];

                          if (isSplit && hasGrandchildren) {
                            // Render L2 tile with L3 grandchildren inside
                            const grandchildLayout = calculateTreemapLayout(hasGrandchildren);

                            return (
                              <Box
                                key={child.name}
                                onClick={() => handleTileClick(child.name)}
                                onMouseEnter={() => setHoveredTile(child.name)}
                                onMouseLeave={() => setHoveredTile(null)}
                                style={{
                                  position: 'absolute',
                                  left: `${rect.x}%`,
                                  top: `${rect.y}%`,
                                  width: `calc(${rect.width}% - 3px)`,
                                  height: `calc(${rect.height}% - 3px)`,
                                  backgroundColor: drillDownColors.child,
                                  borderRadius: 8,
                                  padding: 8,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 8,
                                  cursor: 'pointer',
                                  overflow: 'hidden',
                                  boxShadow: selectedTile === child.name ? `inset 0 0 0 3px #205ae3` : hoveredTile === child.name ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
                                  transition: 'box-shadow 0.2s ease',
                                }}
                              >
                                {/* L2 Parent label */}
                                <Tooltip
                                  label={child.name}
                                  position="top"
                                  withArrow
                                  styles={{
                                    tooltip: {
                                      backgroundColor: '#212121',
                                      color: 'white',
                                      fontSize: 12,
                                      padding: '6px 8px',
                                    },
                                  }}
                                >
                                  <Text size="12px" fw={550} c="#25252a" lh="1.55">
                                    {child.name}
                                  </Text>
                                </Tooltip>

                                {/* L3 Grandchildren treemap */}
                                <Box style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
                                  {grandchildLayout.map((grandRect) => {
                                    const isOthersGrandchild = grandRect.item.isOthers;
                                    return (
                                      <Tooltip
                                        key={grandRect.item.name}
                                        label={grandRect.item.name}
                                        position="top"
                                        withArrow
                                        styles={{
                                          tooltip: {
                                            backgroundColor: '#212121',
                                            color: 'white',
                                            fontSize: 12,
                                            padding: '6px 8px',
                                          },
                                        }}
                                      >
                                        <Box
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleTileClick(grandRect.item.name);
                                          }}
                                          style={{
                                            position: 'absolute',
                                            left: `${grandRect.x}%`,
                                            top: `${grandRect.y}%`,
                                            width: `calc(${grandRect.width}% - 3px)`,
                                            height: `calc(${grandRect.height}% - 3px)`,
                                            backgroundColor: drillDownColors.grandchild,
                                            borderRadius: 8,
                                            padding: 8,
                                            cursor: 'pointer',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 2,
                                            overflow: 'hidden',
                                          }}
                                        >
                                          <Text
                                            size="12px"
                                            fw={550}
                                            c="#25252a"
                                            lh="1.55"
                                            style={{
                                              overflow: 'hidden',
                                              textOverflow: 'ellipsis',
                                              whiteSpace: 'nowrap',
                                            }}
                                          >
                                            {grandRect.item.name}
                                          </Text>
                                        </Box>
                                      </Tooltip>
                                    );
                                  })}
                                </Box>
                              </Box>
                            );
                          }

                          // Render regular L2 tile without grandchildren
                          return (
                            <Tooltip
                              key={child.name}
                              label={child.name}
                              position="top"
                              withArrow
                              styles={{
                                tooltip: {
                                  backgroundColor: '#212121',
                                  color: 'white',
                                  fontSize: 12,
                                  padding: '6px 8px',
                                },
                              }}
                            >
                              <Box
                                onClick={() => handleTileClick(child.name)}
                                onMouseEnter={() => setHoveredTile(child.name)}
                                onMouseLeave={() => setHoveredTile(null)}
                                style={{
                                  position: 'absolute',
                                  left: `${rect.x}%`,
                                  top: `${rect.y}%`,
                                  width: `calc(${rect.width}% - 3px)`,
                                  height: `calc(${rect.height}% - 3px)`,
                                  backgroundColor: drillDownColors.child,
                                  borderRadius: 8,
                                  padding: 8,
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'flex-start',
                                  overflow: 'hidden',
                                  boxShadow: selectedTile === child.name ? `inset 0 0 0 3px #205ae3` : hoveredTile === child.name ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
                                  transition: 'box-shadow 0.2s ease',
                                }}
                              >
                                <Text size="12px" fw={550} c="#25252a" lh="1.55">
                                  {child.name}
                                </Text>
                              </Box>
                            </Tooltip>
                          );
                        });
                      })()}
                    </Box>
                  </Box>
                );
              })()
            ) : (
              // Normal view - show all L1 topics using treemap layout
              <Box style={{ display: 'flex', flex: 1, position: 'relative', overflow: 'hidden' }}>
                {(() => {
                  const layout = calculateTreemapLayout(topics);

                  return layout.map((rect, index) => {
                    const topic = rect.item;
                    const hasChildren = childTopicsState[topic.name] && childTopicsState[topic.name].length > 0;
                    const isSplit = splitTopics.includes(topic.name);
                    const isOthers = topic.name === 'Other' || topic.name === 'Others';
                    const colors = getTopicColor(index, overlay);

                    if (hasChildren && childTopicsState[topic.name]) {
                      // Render tile with children inside
                      const childLayout = calculateTreemapLayout(childTopicsState[topic.name]);

                      return (
                        <Box
                          key={topic.name}
                          onClick={() => handleTileClick(topic.name)}
                          onMouseEnter={() => setHoveredTile(topic.name)}
                          onMouseLeave={() => setHoveredTile(null)}
                          style={{
                            position: 'absolute',
                            left: `${rect.x}%`,
                            top: `${rect.y}%`,
                            width: `calc(${rect.width}% - 3px)`,
                            height: `calc(${rect.height}% - 3px)`,
                            backgroundColor: colors.parent,
                            borderRadius: 8,
                            padding: 8,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            cursor: 'pointer',
                            overflow: 'hidden',
                            boxShadow: selectedTile === topic.name ? `inset 0 0 0 3px #205ae3` : hoveredTile === topic.name ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
                            transition: 'box-shadow 0.2s ease',
                          }}
                        >
                          {/* Parent label */}
                          <Tooltip
                            label={topic.name}
                            position="top"
                            withArrow
                            styles={{
                              tooltip: {
                                backgroundColor: '#212121',
                                color: 'white',
                                fontSize: 12,
                                padding: '6px 8px',
                              },
                            }}
                          >
                            <Text size="12px" fw={550} c="#25252a" lh="1.55">
                              {topic.name}
                            </Text>
                          </Tooltip>

                          {/* Children treemap */}
                          <Box style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
                            {childLayout.map((childRect) => {
                              const child = childRect.item;
                              const isOthersChild = child.isOthers;

                              return (
                                <Tooltip
                                  key={child.name}
                                  label={child.name}
                                  position="top"
                                  withArrow
                                  styles={{
                                    tooltip: {
                                      backgroundColor: '#212121',
                                      color: 'white',
                                      fontSize: 12,
                                      padding: '6px 8px',
                                    },
                                  }}
                                >
                                  <Box
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleTileClick(child.name);
                                    }}
                                    style={{
                                      position: 'absolute',
                                      left: `${childRect.x}%`,
                                      top: `${childRect.y}%`,
                                      width: `calc(${childRect.width}% - 3px)`,
                                      height: `calc(${childRect.height}% - 3px)`,
                                      backgroundColor: colors.child,
                                      borderRadius: 8,
                                      padding: 8,
                                      cursor: 'pointer',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: 2,
                                      overflow: 'hidden',
                                    }}
                                  >
                                    <Text
                                      size="12px"
                                      fw={550}
                                      c="#25252a"
                                      lh="1.55"
                                      style={{
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                      }}
                                    >
                                      {child.name}
                                    </Text>
                                  </Box>
                                </Tooltip>
                              );
                            })}
                          </Box>
                        </Box>
                      );
                    }

                    // Render regular tile without children
                    return (
                      <Tooltip
                        key={topic.name}
                        label={topic.name}
                        position="top"
                        withArrow
                        styles={{
                          tooltip: {
                            backgroundColor: '#212121',
                            color: 'white',
                            fontSize: 12,
                            padding: '6px 8px',
                          },
                        }}
                      >
                        <Box
                          onClick={() => handleTileClick(topic.name)}
                          onMouseEnter={() => setHoveredTile(topic.name)}
                          onMouseLeave={() => setHoveredTile(null)}
                          style={{
                            position: 'absolute',
                            left: `${rect.x}%`,
                            top: `${rect.y}%`,
                            width: `calc(${rect.width}% - 3px)`,
                            height: `calc(${rect.height}% - 3px)`,
                            backgroundColor: colors.parent,
                            borderRadius: 8,
                            padding: 8,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'flex-start',
                            overflow: 'hidden',
                            boxShadow: selectedTile === topic.name ? `inset 0 0 0 3px #205ae3` : hoveredTile === topic.name ? `inset 0 0 0 2px rgba(32, 90, 227, 0.5)` : 'none',
                            transition: 'box-shadow 0.2s ease',
                          }}
                        >
                          <Text size="12px" fw={550} c="#25252a" lh="1.55">
                            {topic.name}
                          </Text>
                        </Box>
                      </Tooltip>
                    );
                  });
                })()}
              </Box>
            )}
              </>
            )}
          </Box>

          {/* Right Panel */}
          {isPanelOpen && selectedTile && (
            <RightPanel
              topicName={selectedTile}
              onClose={() => setIsPanelOpen(false)}
            />
          )}
        </Box>
      </Box>

      {/* Split Modal */}
      <SplitModal
        opened={splitModalOpened}
        onClose={() => setSplitModalOpened(false)}
        onConfirm={handleSplitConfirm}
        selectedTopics={selectedTopics}
        isLoading={isLoadingSplit}
      />

      {/* Merge Modal */}
      <MergeModal
        opened={mergeModalOpened}
        onClose={() => setMergeModalOpened(false)}
        onConfirm={handleMergeConfirm}
        selectedTopics={selectedTopics}
        isLoading={isLoadingMerge}
        hasChildElements={selectedTopics.some(topic => {
          // Check if any selected topic has children (is split)
          if (drilledDownTopic && !drilledDownL2Topic) {
            // We're at L2, check if topic has been split (has grandchildren)
            return splitL2Topics.includes(topic);
          } else if (!drilledDownTopic) {
            // We're at L1, check if topic has been split (has children)
            return splitTopics.includes(topic);
          }
          return false;
        })}
        topicsWithChildren={selectedTopics.filter(topic => {
          if (drilledDownTopic && !drilledDownL2Topic) {
            return splitL2Topics.includes(topic);
          } else if (!drilledDownTopic) {
            return splitTopics.includes(topic);
          }
          return false;
        })}
      />

      {/* Rename Modal */}
      <RenameModal
        opened={renameModalOpened}
        onClose={() => setRenameModalOpened(false)}
        onConfirm={handleRenameConfirm}
        selectedTopics={selectedTopics}
        isLoading={isLoadingRename}
      />

      {/* Remove Modal */}
      <RemoveModal
        opened={removeModalOpened}
        onClose={() => setRemoveModalOpened(false)}
        onConfirm={handleRemoveConfirm}
        selectedTopics={selectedTopics}
        isLoading={isLoadingRemove}
      />
    </Box>
  );
}
