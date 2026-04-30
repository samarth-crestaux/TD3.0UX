'use client';

import { Modal, Box, Text, TextInput, Button } from '@mantine/core';
import { IconArrowMerge } from '@tabler/icons-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

interface MergeModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: (mergedName: string) => void;
  selectedTopics: string[];
  isLoading?: boolean;
  hasChildElements?: boolean;
  topicsWithChildren?: string[];
}

export function MergeModal({ opened, onClose, onConfirm, selectedTopics, isLoading = false, hasChildElements = false, topicsWithChildren = [] }: MergeModalProps) {
  const [mergedName, setMergedName] = useState('');

  // Auto-generate merged name when topics change
  useEffect(() => {
    if (selectedTopics.length >= 2) {
      setMergedName(selectedTopics.join(' and '));
    }
  }, [selectedTopics]);

  const handleConfirm = () => {
    if (mergedName.trim()) {
      onConfirm(mergedName);
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      centered
      withCloseButton={false}
      padding={0}
      radius={16}
      size={463}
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
            <IconArrowMerge size={16} stroke={1.5} color="#212121" />
          </Box>
          <Text size="18px" fw={500} c="#212121" style={{ flex: 1, fontFamily: 'Inter, sans-serif' }}>
            Merge topics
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
        <Box style={{ width: '100%', aspectRatio: '1176/360', position: 'relative' }}>
          <Image
            src="/merge-diagram.png"
            alt="Merge diagram"
            fill
            style={{ objectFit: 'cover' }}
          />
        </Box>

        {/* Description */}
        <Box>
          <Text size="12px" fw={425} c="#212121" lh="1.55" mb={8}>
            These topics will be merged into a single topic
          </Text>
          <Box component="ul" style={{ margin: 0, paddingLeft: 18, listStyleType: 'disc' }}>
            {selectedTopics.map((topic) => (
              <Text key={topic} component="li" size="12px" fw={425} c="#212121" lh="1.55">
                {topic}
              </Text>
            ))}
          </Box>
        </Box>

        {/* Input */}
        <Box>
          <Text size="12px" fw={650} c="#25252a" lh="1.55" mb={6}>
            Merged topic name
          </Text>
          <TextInput
            value={mergedName}
            onChange={(e) => setMergedName(e.currentTarget.value)}
            placeholder="Enter merged topic name"
            styles={{
              input: {
                height: 36,
                fontSize: 14,
                fontWeight: 425,
                color: '#25252a',
                backgroundColor: 'white',
                border: '1px solid #dee5eb',
                borderRadius: 8,
                padding: '0 12px',
                '&:focus': {
                  borderColor: '#304ffe',
                },
              },
            }}
          />
        </Box>

        {/* Warning Banner */}
        {hasChildElements && topicsWithChildren.length > 0 && (
          <Box
            style={{
              backgroundColor: '#fff9db',
              border: '1px solid #ffe066',
              borderRadius: 8,
              padding: '12px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            <Text size="14px" fw={550} c="#25252a" lh="1.55">
              Merging topics with child topics
            </Text>
            <Text size="14px" fw={425} c="#5d666f" lh="1.55">
              {topicsWithChildren[0]} contains child topics. Upon merge the child topics will be merged as well.
            </Text>
          </Box>
        )}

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
            onClick={handleConfirm}
            loading={isLoading}
            disabled={!mergedName.trim()}
            styles={{
              root: {
                backgroundColor: '#304ffe',
                borderRadius: 8,
                padding: '12px 16px',
                height: 'auto',
                '&:hover': {
                  backgroundColor: '#2845e3',
                },
                '&:disabled': {
                  backgroundColor: '#a1b0b7',
                  cursor: 'not-allowed',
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
            Merge topics
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
