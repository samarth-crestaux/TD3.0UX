'use client';

import { Modal, Box, Text, Button } from '@mantine/core';
import { IconCircleMinus } from '@tabler/icons-react';
import Image from 'next/image';

interface RemoveModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: () => void;
  selectedTopics: string[];
  isLoading?: boolean;
}

export function RemoveModal({ opened, onClose, onConfirm, selectedTopics, isLoading = false }: RemoveModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      withCloseButton={false}
      padding={0}
      radius={16}
      size={589}
      styles={{
        content: {
          boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
        },
        body: {
          padding: 0,
        },
      }}
    >
      <Box style={{ padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Header */}
        <Box style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Box style={{ width: 16, height: 16, overflow: 'clip', position: 'relative', flexShrink: 0 }}>
            <IconCircleMinus size={16} stroke={1.5} color="#212121" />
          </Box>
          <Text size="18px" fw={500} c="#212121" style={{ flex: 1, fontFamily: 'Inter, sans-serif' }}>
            Remove topics
          </Text>
          <Box
            style={{
              backgroundColor: '#f1f5ff',
              padding: '0 8px',
              height: 22,
              borderRadius: 9999,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Text size="12px" fw={550} c="#25252a" lh="1.55">
              {selectedTopics.length} selected
            </Text>
          </Box>
        </Box>

        {/* Diagram */}
        <Box style={{ width: '100%', aspectRatio: '1572/747', position: 'relative' }}>
          <Image
            src="/remove-diagram.png"
            alt="Remove diagram"
            fill
            style={{ objectFit: 'cover' }}
          />
        </Box>

        {/* Description */}
        <Box>
          <Text size="14px" fw={400} c="#212121" lh="20px" mb={0} style={{ fontFamily: 'Inter, sans-serif' }}>
            You are removing:
          </Text>
          <Box component="ul" style={{ margin: 0, paddingLeft: 21, listStyleType: 'disc' }}>
            {selectedTopics.map((topic) => (
              <Text key={topic} component="li" size="14px" fw={400} c="#212121" lh="20px" mb={0}>
                {topic}
              </Text>
            ))}
          </Box>
          <Text size="14px" fw={425} c="#212121" lh="20px" mt={12} style={{ fontFamily: 'Inter, sans-serif' }}>
            All items from these topics will be removed from this hierarchy and their data will be moved into the "Others" topic.
          </Text>
        </Box>

        {/* Actions */}
        <Box style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 16 }}>
          <Text
            size="14px"
            fw={500}
            c="#304ffe"
            onClick={onClose}
            style={{
              cursor: 'pointer',
              lineHeight: '16px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Cancel
          </Text>
          <Button
            onClick={onConfirm}
            loading={isLoading}
            styles={{
              root: {
                backgroundColor: '#304ffe',
                borderRadius: 8,
                padding: '12px 16px',
                height: 'auto',
                '&:hover': {
                  backgroundColor: '#2845e3',
                },
              },
              label: {
                fontSize: 14,
                fontWeight: 500,
                lineHeight: '16px',
                color: 'white',
                fontFamily: 'Inter, sans-serif',
              },
            }}
          >
            Remove topics
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
