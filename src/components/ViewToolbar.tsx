'use client';

import { Box, Text, Button, Menu } from '@mantine/core';
import Image from 'next/image';
import { useState } from 'react';

interface ViewToolbarProps {
  topicName: string;
  drilledDownTopic?: string | null;
  drilledDownL2Topic?: string | null;
  onBreadcrumbBack?: () => void;
  onOverlayChange?: (overlay: OverlayType) => void;
  viewMode?: 'treemap' | 'bubble';
  onViewModeChange?: (mode: 'treemap' | 'bubble') => void;
}

export type OverlayType = 'average-handle-time' | 'csat' | 'resolution-rate' | 'sentiment' | 'none';

export function ViewToolbar({ topicName, drilledDownTopic = null, drilledDownL2Topic = null, onBreadcrumbBack, onOverlayChange, viewMode = 'treemap', onViewModeChange }: ViewToolbarProps) {
  const [selectedOverlay, setSelectedOverlay] = useState<OverlayType>('none');

  const handleOverlaySelect = (overlay: OverlayType) => {
    setSelectedOverlay(overlay);
    if (onOverlayChange) {
      onOverlayChange(overlay);
    }
  };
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
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        {/* Topic Name / Breadcrumb */}
        <Text
          size="12px"
          fw={425}
          c="#5d666f"
          lh="1.55"
          style={{
            width: 286,
            fontFamily: 'Inter, sans-serif',
            flexShrink: 0,
          }}
        >
          {drilledDownL2Topic ? (
            <>
              <Text
                component="span"
                c="#205ae3"
                onClick={onBreadcrumbBack}
                style={{
                  cursor: 'pointer',
                }}
              >
                {topicName}
              </Text>
              {' / '}
              <Text
                component="span"
                c="#205ae3"
                onClick={onBreadcrumbBack}
                style={{
                  cursor: 'pointer',
                }}
              >
                {drilledDownTopic}
              </Text>
              {' / '}{drilledDownL2Topic}
            </>
          ) : drilledDownTopic ? (
            <>
              <Text
                component="span"
                c="#205ae3"
                onClick={onBreadcrumbBack}
                style={{
                  cursor: 'pointer',
                }}
              >
                {topicName}
              </Text>
              {' / '}{drilledDownTopic}
            </>
          ) : (
            topicName
          )}
        </Text>

        {/* Divider */}
        <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
            <Box style={{ position: 'relative', width: 22, height: 0 }}>
              <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                <Image src="/divider-line-view.svg" alt="" width={22} height={2} />
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Selection options - flex container */}
        <Box style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: '1 0 0', minHeight: 1, minWidth: 1 }}>
          {/* Overlay options container */}
          <Box style={{ display: 'flex', alignItems: 'center', gap: 8, backgroundColor: 'white', borderRadius: 9999, flexShrink: 0 }}>
            {/* Overlay button with menu */}
            <Menu shadow="md" width={428} position="bottom-start" offset={8}>
              <Menu.Target>
                <Button
                  leftSection={
                    <Box style={{ width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Image src="/overlay-stack-icon.svg" alt="" width={14} height={14} />
                    </Box>
                  }
                  styles={{
                    root: {
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: '0 6px',
                      height: 22,
                      '&:hover': {
                        backgroundColor: '#f8f9fa',
                      },
                    },
                    inner: {
                      gap: 4,
                    },
                    label: {
                      fontSize: 12,
                      fontWeight: 550,
                      color: '#205ae3',
                      lineHeight: '1.55',
                      fontFamily: 'Inter, sans-serif',
                    },
                    section: {
                      marginLeft: 0,
                      marginRight: 0,
                    },
                  }}
                >
                  Overlay: {selectedOverlay === 'sentiment' ? 'Sentiment' : selectedOverlay === 'average-handle-time' ? 'Average handle time' : selectedOverlay === 'csat' ? 'CSAT' : selectedOverlay === 'resolution-rate' ? 'Resolution Rate' : 'None'}
                </Button>
              </Menu.Target>

              <Menu.Dropdown
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee5eb',
                  borderRadius: 8,
                  padding: 16,
                  boxShadow: '0px 17px 17px 0px rgba(0,0,0,0.04), 0px 36px 28px 0px rgba(0,0,0,0.05), 0px 1px 3px 0px rgba(0,0,0,0.05)',
                }}
              >
                <Text size="14px" fw={425} c="#25252a" lh="1.55" mb={8} style={{ fontFamily: 'Inter, sans-serif' }}>
                  Select an overlay
                </Text>

                {/* Average handle time */}
                <Menu.Item
                  onClick={() => handleOverlaySelect('average-handle-time')}
                  style={{
                    backgroundColor: selectedOverlay === 'average-handle-time' ? '#f1f5ff' : 'white',
                    border: selectedOverlay === 'average-handle-time' ? '1px solid #205ae3' : '1px solid #ebf0f5',
                    borderRadius: 8,
                    padding: '12px 16px',
                    height: 46,
                    marginBottom: 8,
                  }}
                >
                  <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Text size="14px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif', flexShrink: 0 }}>
                      Average handle time
                    </Text>
                    <GradientScale minLabel="2 min" midLabel="8 min" maxLabel="18min" />
                  </Box>
                </Menu.Item>

                {/* CSAT */}
                <Menu.Item
                  onClick={() => handleOverlaySelect('csat')}
                  style={{
                    backgroundColor: selectedOverlay === 'csat' ? '#f1f5ff' : 'white',
                    border: selectedOverlay === 'csat' ? '1px solid #205ae3' : '1px solid #ebf0f5',
                    borderRadius: 8,
                    padding: '12px 16px',
                    height: 46,
                    marginBottom: 8,
                  }}
                >
                  <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Text size="14px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif', flexShrink: 0, width: 138 }}>
                      CSAT
                    </Text>
                    <GradientScale minLabel="0" midLabel="5" maxLabel="10" />
                  </Box>
                </Menu.Item>

                {/* Resolution Rate */}
                <Menu.Item
                  onClick={() => handleOverlaySelect('resolution-rate')}
                  style={{
                    backgroundColor: selectedOverlay === 'resolution-rate' ? '#f1f5ff' : 'white',
                    border: selectedOverlay === 'resolution-rate' ? '1px solid #205ae3' : '1px solid #ebf0f5',
                    borderRadius: 8,
                    padding: '12px 16px',
                    height: 46,
                    marginBottom: 8,
                  }}
                >
                  <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Text size="14px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif', flexShrink: 0, width: 138 }}>
                      Resolution Rate
                    </Text>
                    <GradientScale minLabel="0%" midLabel="50%" maxLabel="100%" />
                  </Box>
                </Menu.Item>

                {/* Sentiment */}
                <Menu.Item
                  onClick={() => handleOverlaySelect('sentiment')}
                  style={{
                    backgroundColor: selectedOverlay === 'sentiment' ? '#f1f5ff' : 'white',
                    border: selectedOverlay === 'sentiment' ? '1px solid #205ae3' : '1px solid #ebf0f5',
                    borderRadius: 8,
                    padding: '12px 16px',
                    height: 46,
                    marginBottom: 8,
                  }}
                >
                  <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Text size="14px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif', flexShrink: 0, width: 138 }}>
                      Sentiment
                    </Text>
                    <GradientScale minLabel="Negative" midLabel="Neutral" maxLabel="Positive" />
                  </Box>
                </Menu.Item>

                {/* None */}
                <Menu.Item
                  onClick={() => handleOverlaySelect('none')}
                  style={{
                    backgroundColor: selectedOverlay === 'none' ? '#f1f5ff' : 'white',
                    border: selectedOverlay === 'none' ? '1px solid #205ae3' : '1px solid #ebf0f5',
                    borderRadius: 8,
                    padding: '12px 16px',
                    height: 46,
                  }}
                >
                  <Text size="14px" fw={550} c="#25252a" lh="1.55" style={{ fontFamily: 'Inter, sans-serif' }}>
                    None
                  </Text>
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>

            {/* Gradient scale - only show when not "None" */}
            {selectedOverlay !== 'none' && (
              <>
                {/* Divider */}
                <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
                    <Box style={{ position: 'relative', width: 22, height: 0 }}>
                      <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                        <Image src="/divider-line-view.svg" alt="" width={22} height={2} />
                      </Box>
                    </Box>
                  </Box>
                </Box>

                {/* Sentiment gradient container */}
                <Box style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
                  <Box style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', padding: '4px 8px', borderRadius: 4, gap: '2px 33px', width: 209, height: '100%' }}>
                    <Box style={{ width: 184, height: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Box style={{
                        transform: 'rotate(90deg)',
                        width: 8,
                        height: 184,
                        background: 'linear-gradient(180deg, #558B2F 0%, #8BC34A 21.59%, #C5E1A5 42.94%, #F8BBD0 63.77%, #E91E63 83.57%, #AD1457 100%)',
                      }} />
                    </Box>
                    <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 43.235, flexShrink: 0, fontFamily: 'Inter, sans-serif' }}>
                      {selectedOverlay === 'sentiment' ? 'Negative' : selectedOverlay === 'average-handle-time' ? '2 min' : selectedOverlay === 'csat' ? '0' : '0%'}
                    </Text>
                    <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 35.191, flexShrink: 0, textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
                      {selectedOverlay === 'sentiment' ? 'Neutral' : selectedOverlay === 'average-handle-time' ? '8 min' : selectedOverlay === 'csat' ? '5' : '50%'}
                    </Text>
                    <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 38.208, flexShrink: 0, textAlign: 'right', fontFamily: 'Inter, sans-serif' }}>
                      {selectedOverlay === 'sentiment' ? 'Positive' : selectedOverlay === 'average-handle-time' ? '18min' : selectedOverlay === 'csat' ? '10' : '100%'}
                    </Text>
                  </Box>
                </Box>
              </>
            )}
          </Box>

          {/* View Timelapse Button */}
          <Button
            leftSection={
              <Box style={{ width: 14, height: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M7 3.5V7H10.5M12.25 7C12.25 9.89949 9.89949 12.25 7 12.25C4.10051 12.25 1.75 9.89949 1.75 7C1.75 4.10051 4.10051 1.75 7 1.75C9.89949 1.75 12.25 4.10051 12.25 7Z" stroke="#25252a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10.0625 1.75L11.375 3.0625M11.375 3.0625L12.6875 4.375M11.375 3.0625L10.0625 4.375M11.375 3.0625L12.6875 1.75" stroke="#25252a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Box>
            }
            styles={{
              root: {
                backgroundColor: 'white',
                border: '1px solid #dee5eb',
                padding: '0 12px',
                height: 30,
                borderRadius: 9999,
                flexShrink: 0,
                '&:hover': {
                  backgroundColor: '#f8f9fa',
                },
              },
              inner: {
                gap: 4,
              },
              label: {
                fontSize: 12,
                fontWeight: 550,
                color: '#25252a',
                lineHeight: '1.55',
                fontFamily: 'Inter, sans-serif',
              },
              section: {
                marginLeft: 0,
                marginRight: 0,
              },
            }}
          >
            View timelapse
          </Button>
        </Box>

        {/* Viz choice */}
        <Box style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          {/* Divider */}
          <Box style={{ width: 0, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Box style={{ transform: 'rotate(90deg)', width: 22, height: 0 }}>
              <Box style={{ position: 'relative', width: 22, height: 0 }}>
                <Box style={{ position: 'absolute', inset: '-1px 0 0 0' }}>
                  <Image src="/divider-line-view.svg" alt="" width={22} height={2} />
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Bubble chart button */}
          <Box
            onClick={() => onViewModeChange?.('bubble')}
            style={{
              backgroundColor: viewMode === 'bubble' ? 'white' : 'transparent',
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
              flexShrink: 0,
              cursor: 'pointer',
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

          {/* Treemap button */}
          <Box
            onClick={() => onViewModeChange?.('treemap')}
            style={{
              backgroundColor: viewMode === 'treemap' ? 'white' : 'transparent',
              width: 30,
              height: 30,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 8,
              flexShrink: 0,
              cursor: 'pointer',
            }}
          >
            <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
              <Box style={{ position: 'absolute', inset: '16.67%' }}>
                <Box style={{ position: 'absolute', inset: '-6.96%' }}>
                  <Image src="/treemap-icon.svg" alt="Treemap" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

// Helper component for gradient scale display
function GradientScale({ minLabel, midLabel, maxLabel }: { minLabel: string; midLabel: string; maxLabel: string }) {
  return (
    <Box style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
      <Box style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', padding: '4px 8px', borderRadius: 4, gap: '2px 33px', width: 209, height: '100%' }}>
        <Box style={{ width: 184, height: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Box style={{
            transform: 'rotate(90deg)',
            width: 8,
            height: 184,
            background: 'linear-gradient(180deg, #558B2F 0%, #8BC34A 21.59%, #C5E1A5 42.94%, #F8BBD0 63.77%, #E91E63 83.57%, #AD1457 100%)',
          }} />
        </Box>
        <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 43.235, flexShrink: 0, fontFamily: 'Inter, sans-serif' }}>
          {minLabel}
        </Text>
        <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 35.191, flexShrink: 0, textAlign: 'center', fontFamily: 'Inter, sans-serif' }}>
          {midLabel}
        </Text>
        <Text size="10px" fw={400} c="#212121" lh="normal" style={{ width: 38.208, flexShrink: 0, textAlign: 'right', fontFamily: 'Inter, sans-serif' }}>
          {maxLabel}
        </Text>
      </Box>
    </Box>
  );
}
