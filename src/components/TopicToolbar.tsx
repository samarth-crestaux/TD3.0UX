'use client';

import { Box, Text, Group, Menu } from '@mantine/core';
import {
  IconArrowsSplit2,
  IconArrowMerge,
  IconTextSize,
  IconCircleMinus
} from '@tabler/icons-react';
import Image from 'next/image';
import { useState, ReactNode } from 'react';

interface TopicToolbarProps {
  topicName: string;
  selectedCount: number;
  onClearSelection: () => void;
  onSplit?: () => void;
  onMerge?: () => void;
  onRename?: () => void;
  onRemove?: () => void;
  hasAlreadySplitTopics?: boolean;
  drilledDownTopic?: string | null;
  drilledDownL2Topic?: string | null;
  onBreadcrumbBack?: () => void;
}

interface ActionButtonProps {
  icon: ReactNode;
  label: string;
  enabled: boolean;
  onClick?: () => void;
}

function ActionButton({ icon, label, enabled, onClick }: ActionButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  return (
    <Group
      gap={4}
      onMouseEnter={() => enabled && setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setIsPressed(false);
      }}
      onMouseDown={() => enabled && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      onClick={() => enabled && onClick?.()}
      style={{
        cursor: enabled ? 'pointer' : 'not-allowed',
        padding: '0 6px',
        height: 22,
        borderRadius: 4,
        backgroundColor: !enabled ? '#f8f9fa' : (isPressed ? '#ebf0f5' : (isHovered ? '#f8f9fa' : 'transparent')),
        transition: 'background-color 0.15s ease',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Box style={{
        display: 'flex',
        alignItems: 'center',
        color: enabled ? '#205ae3' : '#a1b0b7',
        transition: 'color 0.15s ease',
      }}>
        {icon}
      </Box>
      <Text size="12px" fw={550} c={enabled ? '#205ae3' : '#a1b0b7'} lh="1.55">
        {label}
      </Text>
    </Group>
  );
}

const paletteOptions = [
  { name: 'cyan', icon: '/palette-cyan-filled.svg', color: '#22B8CF' },
  { name: 'lime', icon: '/palette-lime-filled.svg', color: '#94D82D' },
  { name: 'orange', icon: '/palette-orange-filled.svg', color: '#FD7E14' },
  { name: 'pink', icon: '/palette-pink-filled.svg', color: '#F06595' },
  { name: 'purple', icon: '/palette-purple-filled.svg', color: '#796EF5' },
];

export function TopicToolbar({ topicName, selectedCount, onClearSelection, onSplit, onMerge, onRename, onRemove, hasAlreadySplitTopics = false, drilledDownTopic = null, drilledDownL2Topic = null, onBreadcrumbBack }: TopicToolbarProps) {
  return (
    <Box
      style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #dee5eb',
        padding: 8,
      }}
    >
      <Box
        style={{
          backgroundColor: '#f8f9fa',
          borderRadius: 16,
          padding: '8px 16px',
          height: 38,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Breadcrumb or Topic Name */}
        {drilledDownL2Topic ? (
          <Text
            size="12px"
            fw={550}
            c="#5d666f"
            style={{
              width: 286,
              fontFamily: 'Inter, sans-serif',
              lineHeight: 0,
            }}
          >
            <Text
              component="span"
              c="#205ae3"
              onClick={onBreadcrumbBack}
              style={{
                cursor: 'pointer',
                lineHeight: '1.55',
              }}
            >
              {topicName}
            </Text>
            <Text
              component="span"
              style={{
                lineHeight: '1.55',
              }}
            >
              {' / '}
            </Text>
            <Text
              component="span"
              c="#205ae3"
              onClick={onBreadcrumbBack}
              style={{
                cursor: 'pointer',
                lineHeight: '1.55',
              }}
            >
              {drilledDownTopic}
            </Text>
            <Text
              component="span"
              style={{
                lineHeight: '1.55',
              }}
            >
              {' / '}{drilledDownL2Topic}
            </Text>
          </Text>
        ) : drilledDownTopic ? (
          <Text
            size="12px"
            fw={550}
            c="#5d666f"
            style={{
              width: 286,
              fontFamily: 'Inter, sans-serif',
              lineHeight: 0,
            }}
          >
            <Text
              component="span"
              c="#205ae3"
              onClick={onBreadcrumbBack}
              style={{
                cursor: 'pointer',
                lineHeight: '1.55',
              }}
            >
              {topicName}{' '}
            </Text>
            <Text
              component="span"
              style={{
                lineHeight: '1.55',
              }}
            >
              {'/ '}{drilledDownTopic}
            </Text>
          </Text>
        ) : (
          <Text size="12px" fw={550} c="#5d666f" lh="1.55" style={{ width: 286, fontFamily: 'Inter, sans-serif' }}>
            {topicName}
          </Text>
        )}

        {/* Divider */}
        <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
            <Box style={{ position: 'relative', width: 22, height: 0 }}>
              <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                <Image src="/divider-line.svg" alt="" width={22} height={2} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Undo/Redo buttons */}
        <Group gap={8}>
          <Box
            style={{
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
            }}
          >
            <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
              <Box style={{ position: 'absolute', inset: '29.17% 16.67% 20.83% 20.83%' }}>
                <Box style={{ position: 'absolute', inset: '-9.29% -7.43%' }}>
                  <Image src="/arrow-back.svg" alt="Undo" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                </Box>
              </Box>
            </Box>
          </Box>
          <Box
            style={{
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
            }}
          >
            <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
              <Box style={{ position: 'absolute', inset: '29.17% 20.83% 20.83% 16.67%' }}>
                <Box style={{ position: 'absolute', inset: '-9.29% -7.43%' }}>
                  <Image src="/arrow-forward.svg" alt="Redo" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Group>

        {/* Divider */}
        <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
            <Box style={{ position: 'relative', width: 22, height: 0 }}>
              <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                <Image src="/divider-line.svg" alt="" width={22} height={2} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Selection and actions */}
        <Box style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          {/* Selection tag */}
          <Box
            style={{
              backgroundColor: '#ebf0f5',
              border: '1px solid #dee5eb',
              padding: '0 8px',
              height: 22,
              borderRadius: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text size="12px" fw={550} c={selectedCount > 0 ? '#25252a' : '#a1b0b7'} lh="1.55">
              {selectedCount} selected
            </Text>
            {selectedCount > 0 && (
              <Box
                onClick={onClearSelection}
                style={{
                  width: 14,
                  height: 14,
                  overflow: 'clip',
                  position: 'relative',
                  flexShrink: 0,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box style={{ position: 'absolute', inset: '25%' }}>
                  <Box style={{ position: 'absolute', inset: '-10%' }}>
                    <Image src="/x-icon.svg" alt="Clear" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                  </Box>
                </Box>
              </Box>
            )}
          </Box>

          {/* Action buttons */}
          <Group gap={16}>
            <ActionButton
              icon={<IconArrowsSplit2 size={14} stroke={1.5} />}
              label="Split"
              enabled={selectedCount > 0 && !hasAlreadySplitTopics}
              onClick={onSplit}
            />

            <ActionButton
              icon={<IconArrowMerge size={14} stroke={1.5} />}
              label="Merge"
              enabled={selectedCount > 1}
              onClick={onMerge}
            />

            <ActionButton
              icon={<IconTextSize size={14} stroke={1.5} />}
              label="Rename"
              enabled={selectedCount > 0 && selectedCount <= 5}
              onClick={onRename}
            />

            <ActionButton
              icon={<IconCircleMinus size={14} stroke={1.5} />}
              label="Remove"
              enabled={selectedCount > 0}
              onClick={onRemove}
            />
          </Group>
        </Box>

        {/* Palette button - Removed: Using fixed Crests colors */}

        {/* Divider */}
        <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
            <Box style={{ position: 'relative', width: 22, height: 0 }}>
              <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                <Image src="/divider-line.svg" alt="" width={22} height={2} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Visualization buttons */}
        <Group gap={8}>
          <Box
            style={{
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
            }}
          >
            <Box style={{ position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
              <Box style={{ position: 'absolute', bottom: '8.33%', left: '50%', right: '12.5%', top: '54.17%' }}>
                <Image src="/cluster-circle-1.svg" alt="" width={14} height={14} style={{ position: 'absolute', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} />
              </Box>
              <Box style={{ position: 'absolute', inset: '37.5% 41.67% 12.5% 8.33%' }}>
                <Image src="/cluster-circle-2.svg" alt="" width={14} height={14} style={{ position: 'absolute', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} />
              </Box>
              <Box style={{ position: 'absolute', inset: '8.33% 12.5% 33.33% 29.17%' }}>
                <Image src="/cluster-circle-3.svg" alt="" width={14} height={14} style={{ position: 'absolute', inset: 0, maxWidth: 'none', width: '100%', height: '100%' }} />
              </Box>
            </Box>
          </Box>
          <Box
            style={{
              backgroundColor: 'white',
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
            }}
          >
            <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
              <Box style={{ position: 'absolute', inset: '16.67%' }}>
                <Box style={{ position: 'absolute', inset: '-6.96%' }}>
                  <Image src="/treemap.svg" alt="Treemap" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Group>
      </Box>
    </Box>
  );
}
