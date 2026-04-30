'use client';

import { Box, Text, ScrollArea } from '@mantine/core';
import Image from 'next/image';
import { IconDownload, IconInfoCircle } from '@tabler/icons-react';
import { useState, useRef, useEffect } from 'react';

interface RightPanelProps {
  topicName: string;
  onClose: () => void;
}

const topicDescriptions: Record<string, string> = {
  'Phone bill support': 'Conversations about phone bills, charges, payment issues, plan details, and refunds.',
  'iPhone trade in': 'Customer inquiries about trading in their iPhone for credit or upgrade.',
  'Family plan': 'Questions about family plan options, pricing, adding members, and shared features.',
  'Software update': 'Issues related to device software updates, installation problems, and compatibility.',
  'Samsung Device Support': 'Support requests for Samsung devices including setup, troubleshooting, and features.',
  'Promotions': 'Inquiries about current promotions, special offers, discounts, and limited-time deals.',
  'Upgrades': 'Questions about device upgrades, eligibility, pricing, and upgrade process.',
  'Retention': 'Conversations with customers considering cancellation, retention offers, and loyalty programs.',
  'Accessories': 'Inquiries about device accessories, cases, chargers, and compatible products.',
  'Others': 'Miscellaneous topics that don\'t fit into primary categories.',
};

const topicKeywords: Record<string, string[]> = {
  'Phone bill support': ['bill', 'payment', 'charge', 'invoice'],
  'iPhone trade in': ['trade', 'iPhone', 'credit', 'value'],
  'Family plan': ['family', 'shared', 'multiple', 'plan'],
  'Software update': ['update', 'software', 'version', 'install'],
  'Samsung Device Support': ['Samsung', 'Galaxy', 'device', 'setup'],
  'Promotions': ['promo', 'discount', 'offer', 'deal'],
  'Upgrades': ['upgrade', 'new phone', 'eligible', 'switch'],
  'Retention': ['cancel', 'keep', 'retain', 'stay'],
  'Accessories': ['case', 'charger', 'screen', 'accessory'],
  'Others': ['other', 'misc', 'general', 'question'],
};

export function RightPanel({ topicName, onClose }: RightPanelProps) {
  const description = topicDescriptions[topicName] || 'General customer inquiries and support requests.';
  const keywords = topicKeywords[topicName] || ['general', 'support', 'inquiry', 'help'];

  const [panelWidth, setPanelWidth] = useState(400);
  const [isResizing, setIsResizing] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;

      const newWidth = window.innerWidth - e.clientX;
      if (newWidth >= 300 && newWidth <= 800) {
        setPanelWidth(newWidth);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  return (
    <Box
      ref={panelRef}
      style={{
        width: panelWidth,
        height: '100%',
        backgroundColor: 'white',
        borderLeft: '1px solid #dee5eb',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        position: 'relative',
      }}
    >
      {/* Drag handle */}
      <Box
        onMouseDown={(e) => {
          e.preventDefault();
          setIsResizing(true);
        }}
        style={{
          position: 'absolute',
          left: -4,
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
          if (!isResizing) {
            e.currentTarget.style.backgroundColor = 'transparent';
          }
        }}
      >
        <Box
          style={{
            width: 3,
            height: 40,
            backgroundColor: isResizing ? '#205ae3' : '#adb5bd',
            borderRadius: 2,
            transition: 'background-color 0.2s ease',
          }}
        />
      </Box>
      {/* Header */}
      <Box
        style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #dee5eb',
          padding: '8px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text size="16px" fw={550} c="#212121" lh="1.55">
          {topicName}
        </Text>

        {/* Close button */}
        <Box
          onClick={onClose}
          style={{
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 8,
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          <Box style={{ overflow: 'clip', position: 'relative', width: 14, height: 14, flexShrink: 0 }}>
            <Box style={{ position: 'absolute', inset: '25%' }}>
              <Box style={{ position: 'absolute', inset: '-10.71%' }}>
                <Image src="/close-icon-x.svg" alt="Close" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Body */}
      <ScrollArea style={{ flex: 1 }}>
        <Box
          style={{
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          {/* Description */}
          <Box style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Text size="12px" fw={650} c="#212121" lh="1.55">
              Description
            </Text>
            <Text size="12px" fw={425} c="#5d666f" lh="1.55">
              {description}
            </Text>
          </Box>

          {/* Trends and Outcomes */}
          <Box style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <Text size="12px" fw={650} c="#212121" lh="1.55">
              Trends and Outcomes
            </Text>
            <Box style={{ width: '100%', position: 'relative', paddingTop: 65, paddingBottom: 20 }}>
              <Image src="/trends-chart.svg" alt="Trends chart" width={340} height={60} style={{ display: 'block', width: '100%', height: 'auto' }} />
              <Box style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', paddingLeft: 8, paddingRight: 8 }}>
                <Text size="10px" c="rgba(0,0,0,0.54)">1/1</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">1/30</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">2/28</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">3/30</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">4/30</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">5/30</Text>
                <Text size="10px" c="rgba(0,0,0,0.54)">6/30</Text>
              </Box>
              <Box style={{ position: 'absolute', right: 0, top: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 65, alignItems: 'flex-end' }}>
                <Text size="11px" c="rgba(33,33,33,0.5)">16</Text>
                <Text size="11px" c="rgba(33,33,33,0.5)">8</Text>
                <Text size="11px" c="rgba(33,33,33,0.5)">0</Text>
              </Box>
            </Box>
          </Box>

          {/* Metrics */}
          <Box
            style={{
              backgroundColor: '#f8f9fa',
              padding: 16,
              borderRadius: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <Box style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <Box style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 60 }}>
                <Text size="14px" fw={500} c="#212121">
                  AHT
                </Text>
                <Text size="14px" fw={500} c="#212121">
                  22m 20s
                </Text>
              </Box>

              <Box style={{ width: 0, height: 42, borderLeft: '1px solid #dee5eb' }} />

              <Box style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 110 }}>
                <Text size="14px" fw={500} c="#212121">
                  Resolution Rate
                </Text>
                <Text size="14px" fw={500} c="#212121">
                  56%
                </Text>
              </Box>

              <Box style={{ width: 0, height: 42, borderLeft: '1px solid #dee5eb' }} />

              <Box style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 60 }}>
                <Text size="14px" fw={500} c="#212121">
                  CSAT
                </Text>
                <Text size="14px" fw={500} c="#212121">
                  5.4
                </Text>
              </Box>
            </Box>

            <Box style={{ display: 'flex', gap: 8 }}>
              <Box style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 130 }}>
                <Text size="14px" fw={500} c="#212121">
                  Convo Sentiment
                </Text>
                <Box style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <Text size="14px" fw={500} c="#fa5252">
                    -0.69
                  </Text>
                  <Box style={{ width: 13, height: 13, position: 'relative', transform: 'rotate(-90deg)' }}>
                    <Image src="/sentiment-gauge.svg" alt="Sentiment" width={13} height={13} style={{ display: 'block' }} />
                  </Box>
                </Box>
              </Box>

              <Box style={{ display: 'flex', flexDirection: 'column', gap: 4, justifyContent: 'space-between' }}>
                <Box style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <Box style={{ width: 6, height: 6, backgroundColor: '#ff5722', borderRadius: 2 }} />
                  <Text size="10px" fw={400} c="rgba(33,33,33,0.5)">
                    Negative: <Text component="span" size="10px" fw={500} c="#212121">76</Text>
                  </Text>
                </Box>
                <Box style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <Box style={{ width: 6, height: 6, backgroundColor: '#4caf50', borderRadius: 2 }} />
                  <Text size="10px" fw={400} c="rgba(33,33,33,0.5)">
                    Positive: <Text component="span" size="10px" fw={500} c="#212121">11</Text>
                  </Text>
                </Box>
                <Box style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <Box style={{ width: 6, height: 6, backgroundColor: '#cfd8dc', borderRadius: 2 }} />
                  <Text size="10px" fw={400} c="rgba(33,33,33,0.5)">
                    Neutral: <Text component="span" size="10px" fw={500} c="#212121">172</Text>
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Call Reason Examples */}
          <Box style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid #dee2e6', paddingTop: 20 }}>
            <Text size="16px" fw={500} c="#212121">
              Call Reason Examples
            </Text>

            {/* Common words */}
            <Box style={{ display: 'flex', flexDirection: 'column', gap: 12, paddingBottom: 12 }}>
              <Text size="14px" fw={500} c="#495057">
                Common words
              </Text>
              <Box style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {keywords.map((word) => (
                  <Box
                    key={word}
                    style={{
                      backgroundColor: '#e8eaed',
                      padding: '4px 10px',
                      borderRadius: 16,
                    }}
                  >
                    <Text size="12px" fw={400} c="#212121">
                      {word}
                    </Text>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* Call reasons header */}
            <Box style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, paddingBottom: 12 }}>
              <Box style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                <Text size="14px" fw={500} c="#495057">
                  Call reasons · 456
                </Text>
                <IconInfoCircle size={16} color="rgba(0,0,0,0.5)" />
              </Box>
              <IconDownload size={16} color="#212121" style={{ cursor: 'pointer' }} />
            </Box>

            {/* Filter chips */}
            <Box style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Box
                style={{
                  backgroundColor: '#f1f5fe',
                  border: '1px solid #304ffe',
                  padding: '8px 16px',
                  borderRadius: 24,
                  cursor: 'pointer',
                }}
              >
                <Text size="14px" fw={500} c="#343a40">
                  All
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 12, height: 12, backgroundColor: '#ff5722', borderRadius: 4 }} />
                <Text size="14px" fw={500} c="#343a40">
                  Negative (156)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 12, height: 12, backgroundColor: '#4caf50', borderRadius: 4 }} />
                <Text size="14px" fw={500} c="#343a40">
                  Positive (70)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 12, height: 12, backgroundColor: '#cfd8dc', borderRadius: 4 }} />
                <Text size="14px" fw={500} c="#343a40">
                  Neutral (230)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 18, height: 18, backgroundColor: '#f4eeff', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Image src="/emotion-confused.svg" alt="" width={15} height={15} />
                </Box>
                <Text size="14px" fw={500} c="#343a40">
                  Confusion (22)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 18, height: 18, backgroundColor: '#ebfffd', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Image src="/emotion-happy.svg" alt="" width={15} height={15} />
                </Box>
                <Text size="14px" fw={500} c="#343a40">
                  Happiness (9)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 18, height: 18, backgroundColor: '#e9f5ff', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Image src="/emotion-sad.svg" alt="" width={15} height={15} />
                </Box>
                <Text size="14px" fw={500} c="#343a40">
                  Sadness (3)
                </Text>
              </Box>

              <Box
                style={{
                  backgroundColor: 'white',
                  border: '1px solid #dee2e6',
                  padding: '8px 16px',
                  borderRadius: 24,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <Box style={{ width: 18, height: 18, backgroundColor: '#ffeff5', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Image src="/emotion-angry.svg" alt="" width={15} height={15} />
                </Box>
                <Text size="14px" fw={500} c="#343a40">
                  Anger (16)
                </Text>
              </Box>
            </Box>

            {/* Example conversations */}
            <Box style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 16 }}>
              {[1, 2, 3, 4, 5].map((item) => (
                <Box key={item} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Box
                    style={{
                      backgroundColor: '#f8f9fa',
                      padding: 8,
                      borderRadius: 4,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <Box style={{ display: 'flex', gap: 4, alignItems: 'center', paddingBottom: 8, borderBottom: '1px solid #dee2e6' }}>
                      <Box style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Image src="/ai-icon.svg" alt="AI" width={11} height={11} />
                      </Box>
                      <Text size="14px" fw={500} c="#212121">
                        Customer calling to update her address
                      </Text>
                    </Box>
                    <Box style={{ display: 'flex', gap: 16 }}>
                      <Text size="14px" fw={500} c="#212121" style={{ minWidth: 60 }}>
                        Visitor
                      </Text>
                      <Text size="14px" fw={400} c="#212121" style={{ flex: 1 }}>
                        I'm wondering how can I update my address?
                      </Text>
                    </Box>
                  </Box>
                  <Box style={{ display: 'flex', gap: 8 }}>
                    <Text size="12px" fw={400} c="#909090">
                      Rob Hughes • 11/01/2021 8:43 AM •
                    </Text>
                    <Text size="12px" fw={500} c="#304ffe" style={{ cursor: 'pointer' }}>
                      Full Convo ↗
                    </Text>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </ScrollArea>
    </Box>
  );
}
