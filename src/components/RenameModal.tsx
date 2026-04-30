'use client';

import { Modal, Box, Text, TextInput, Button } from '@mantine/core';
import { IconTextSize, IconArrowRight } from '@tabler/icons-react';
import { useState, useEffect } from 'react';

interface RenameModalProps {
  opened: boolean;
  onClose: () => void;
  onConfirm: (renames: Record<string, string>) => void;
  selectedTopics: string[];
  isLoading?: boolean;
}

export function RenameModal({ opened, onClose, onConfirm, selectedTopics, isLoading = false }: RenameModalProps) {
  const [newNames, setNewNames] = useState<Record<string, string>>({});

  // Initialize new names when topics change
  useEffect(() => {
    const initialNames: Record<string, string> = {};
    selectedTopics.forEach(topic => {
      initialNames[topic] = topic;
    });
    setNewNames(initialNames);
  }, [selectedTopics]);

  const handleConfirm = () => {
    // Only include topics that have actually changed
    const changedNames: Record<string, string> = {};
    Object.keys(newNames).forEach(oldName => {
      if (newNames[oldName] !== oldName && newNames[oldName].trim()) {
        changedNames[oldName] = newNames[oldName];
      }
    });

    if (Object.keys(changedNames).length > 0) {
      onConfirm(changedNames);
    }
  };

  const hasChanges = Object.keys(newNames).some(oldName =>
    newNames[oldName] !== oldName && newNames[oldName].trim()
  );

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
            <IconTextSize size={16} stroke={1.5} color="#212121" />
          </Box>
          <Text size="18px" fw={500} c="#212121" style={{ flex: 1, fontFamily: 'Inter, sans-serif' }}>
            Rename topics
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

        {/* Description */}
        <Text size="14px" fw={400} c="#212121" lh="20px" style={{ fontFamily: 'Inter, sans-serif' }}>
          Update names for the selected topics
        </Text>

        {/* Rename List */}
        <Box>
          {/* Column Headers */}
          <Box style={{ display: 'flex', marginBottom: 8 }}>
            <Text size="12px" fw={650} c="#25252a" lh="1.55" style={{ width: 275 }}>
              Existing topic name
            </Text>
            <Text size="12px" fw={650} c="#25252a" lh="1.55" style={{ width: 225 }}>
              New topic name
            </Text>
          </Box>

          {/* Rename Rows */}
          <Box style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {selectedTopics.map((topic) => (
              <Box key={topic} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                {/* Existing name */}
                <Text
                  size="14px"
                  fw={425}
                  c="#25252a"
                  lh="1.55"
                  style={{
                    width: 200,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {topic}
                </Text>

                {/* Arrow */}
                <Box style={{ width: 24, height: 24, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <IconArrowRight size={16} stroke={1.5} color="#304ffe" />
                </Box>

                {/* New name input */}
                <TextInput
                  value={newNames[topic] || ''}
                  onChange={(e) => setNewNames({ ...newNames, [topic]: e.currentTarget.value })}
                  placeholder="Enter new name"
                  styles={{
                    root: {
                      flex: 1,
                    },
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
            ))}
          </Box>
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
            onClick={handleConfirm}
            loading={isLoading}
            disabled={!hasChanges}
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
            Rename topics
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
