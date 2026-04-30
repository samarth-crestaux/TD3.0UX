'use client';

import { Modal, Box, Text, Loader } from '@mantine/core';
import Image from 'next/image';

interface SplitModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedTopics: string[];
  isLoading?: boolean;
}

export function SplitModal({ opened, onClose, onConfirm, selectedTopics, isLoading = false }: SplitModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      withCloseButton={false}
      size={456}
      padding={0}
      radius={16}
      centered
      overlayProps={{
        opacity: 0.5,
        blur: 3,
      }}
    >
      <Box style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: 32 }}>
        {/* Header */}
        <Box style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <Box style={{ width: 16, height: 16, position: 'relative', flexShrink: 0, overflow: 'clip' }}>
            <Box style={{ position: 'absolute', inset: '16.67% 12.5%' }}>
              <Box style={{ position: 'absolute', inset: '-5.63% -5%' }}>
                <Image src="/arrows-split-icon.svg" alt="" width={16} height={16} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
              </Box>
            </Box>
          </Box>
          <Text
            size="18px"
            fw={500}
            c="#212121"
            style={{ flex: 1, fontFamily: 'Inter, sans-serif', lineHeight: 'normal' }}
          >
            Split topics{' '}
          </Text>
          <Box
            style={{
              backgroundColor: '#f1f5ff',
              padding: '0 8px',
              height: 22,
              borderRadius: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Text size="12px" fw={550} c="#25252a" lh="1.55">
              {selectedTopics.length} selected
            </Text>
          </Box>
        </Box>

        {/* Diagram Image */}
        <Box
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1176/419',
          }}
        >
          <Image
            src="/split-diagram.png"
            alt="Split diagram"
            fill
            style={{ objectFit: 'cover' }}
          />
        </Box>

        {/* Description */}
        <Box
          style={{
            fontFamily: 'Inter, sans-serif',
            fontWeight: 425,
            fontSize: 0,
            color: '#212121',
            lineHeight: 0,
            width: '100%',
          }}
        >
          <Text size="12px" fw={425} c="#212121" lh="1.55" mb={0}>
            These topics will be split into their child topics
          </Text>
          <Box
            component="ul"
            style={{
              margin: 0,
              paddingLeft: 0,
              listStyleType: 'disc',
            }}
          >
            {selectedTopics.map((topic, index) => (
              <li key={index} style={{ marginBottom: 0, marginLeft: 'calc(1.5em)' }}>
                <Text component="span" size="12px" fw={425} c="#212121" lh="1.55">
                  {topic}
                </Text>
              </li>
            ))}
          </Box>
        </Box>

        {/* Actions */}
        <Box style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'flex-end' }}>
          <Text
            size="14px"
            fw={500}
            c="#304ffe"
            style={{
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontFamily: 'Inter, sans-serif',
              lineHeight: '16px',
              opacity: isLoading ? 0.5 : 1,
            }}
            onClick={isLoading ? undefined : onClose}
          >
            Cancel
          </Text>
          <Box
            onClick={isLoading ? undefined : onConfirm}
            style={{
              backgroundColor: '#304ffe',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 16px',
              borderRadius: 8,
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
            }}
          >
            {isLoading && (
              <Loader size="sm" color="white" />
            )}
            <Text
              size="14px"
              fw={500}
              c="white"
              style={{
                fontFamily: 'Inter, sans-serif',
                lineHeight: '16px',
              }}
            >
              Split topics
            </Text>
          </Box>
        </Box>
      </Box>
    </Modal>
  );
}
