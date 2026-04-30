'use client';

import { Box, Group, Text, Button } from '@mantine/core';
import { IconFilter } from '@tabler/icons-react';
import Image from 'next/image';
import { useState } from 'react';

interface TopicHeaderProps {
  topicName: string;
  accessType: 'private' | 'shared';
  useCase: string;
  dateRange: string;
  onClose?: () => void;
  onSave?: () => void;
  onEdit?: () => void;
  mode?: 'view' | 'edit';
}

export function TopicHeader({
  topicName,
  accessType,
  useCase,
  dateRange,
  onClose,
  onSave,
  onEdit,
  mode = 'edit',
}: TopicHeaderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Box
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 16px',
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
      }}
    >
      {/* Left section: Close button and Topic Title */}
      <Box style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
        {/* Close button */}
        {onClose && (
          <Box
            onClick={onClose}
            style={{
              width: 24,
              height: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            <Box
              style={{
                position: 'absolute',
                inset: '20.83%',
              }}
            >
              <Image src="/close-icon.svg" alt="Close" width={14} height={14} />
            </Box>
          </Box>
        )}

        {/* Topic Title */}
        <Box
        onMouseEnter={() => mode === 'edit' ? setIsHovered(true) : undefined}
        onMouseLeave={() => mode === 'edit' ? setIsHovered(false) : undefined}
        onClick={mode === 'edit' ? onEdit : undefined}
        style={{
          backgroundColor: mode === 'edit' && isHovered ? '#f8f9fa' : 'white',
          padding: '4px 8px',
          borderRadius: 8,
          minHeight: 58,
          maxHeight: 58,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 24,
          cursor: mode === 'edit' && onEdit ? 'pointer' : 'default',
          transition: 'background-color 0.2s ease',
          boxSizing: 'border-box',
        }}
      >
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
        {/* Title and Badge */}
        <Group gap={8} wrap="nowrap">
          <Text size="18px" fw={550} c="#25252a" lh="1.4">
            {topicName}
          </Text>
          <Box
            style={{
              backgroundColor: '#f1f5fe',
              padding: '0 8px 0 3px',
              height: 22,
              borderRadius: 9999,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <Box
              style={{
                width: 14,
                height: 14,
                overflow: 'clip',
                position: 'relative',
                flexShrink: 0,
              }}
            >
              {accessType === 'private' ? (
                <Box style={{ position: 'absolute', inset: '12.5% 20.83%' }}>
                  <Box style={{ position: 'absolute', inset: '-5.71% -7.35%' }}>
                    <Image src="/lock-icon.svg" alt="" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                  </Box>
                </Box>
              ) : (
                <Box style={{ position: 'absolute', inset: '12.5%' }}>
                  <Box style={{ position: 'absolute', inset: '-5.71%' }}>
                    <Image src="/users-icon.svg" alt="" width={14} height={14} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                  </Box>
                </Box>
              )}
            </Box>
            <Text size="12px" fw={550} c="#25252a" lh="1.55">
              {accessType === 'private' ? 'Private' : 'Shared'}
            </Text>
          </Box>
        </Group>

        {/* Sample info and filter */}
        <Group gap={8} wrap="nowrap">
          <Box style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Box style={{ width: 37, height: 13, position: 'relative' }}>
              <Box style={{ position: 'absolute', inset: '-6.54% -2.27% 0 -2.27%' }}>
                <Image src="/sample-circles.svg" alt="" width={40} height={14} />
              </Box>
            </Box>
            <Text size="12px" fw={425} c="#5d666f" lh="1.55">
              <Text component="span" fw={425}>Sampled</Text>
              <Text component="span" fw={425}> from </Text>
              <Text component="span" c="#25252a" fw={425}>5000</Text>
              <Text component="span" fw={425}> conversations</Text>
            </Text>
          </Box>

          <Box
            style={{
              backgroundColor: '#f1f5fe',
              padding: '0 8px',
              height: 22,
              borderRadius: 6,
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              border: '1px solid #dee5eb',
            }}
          >
            <IconFilter size={14} color="#25252a" stroke={1.5} />
            <Text size="12px" fw={550} c="#25252a" lh="1.55">
              {useCase}, {dateRange}
            </Text>
          </Box>
        </Group>
        </Box>

        {/* Edit Icon - only show in edit mode */}
        {mode === 'edit' && isHovered && onEdit && (
          <Box
            style={{
              width: 24,
              height: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Box style={{ overflow: 'clip', position: 'relative', width: 24, height: 24 }}>
              <Box style={{ position: 'absolute', inset: '12.5% 12.5% 16.67% 16.67%' }}>
                <Box style={{ position: 'absolute', inset: '-5.88%' }}>
                  <Image src="/edit-icon.svg" alt="Edit" width={17} height={17} style={{ display: 'block', maxWidth: 'none', width: '100%', height: '100%' }} />
                </Box>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      </Box>

      {/* Save Button (Edit Mode only) */}
      {mode === 'edit' && onSave && (
        <Button
          onClick={onSave}
          style={{
            backgroundColor: '#304ffe',
            height: 34,
            fontSize: 14,
            fontWeight: 500,
            borderRadius: 6,
            paddingLeft: 18,
            paddingRight: 18,
          }}
        >
          Save
        </Button>
      )}
    </Box>
  );
}
