'use client';

import { Box, Text, Group, Menu } from '@mantine/core';
import { IconBriefcase, IconHistory, IconEdit, IconDotsVertical, IconClockHour4, IconTrash } from '@tabler/icons-react';
import Image from 'next/image';
import { MiniTreemap } from './MiniTreemap';
import { useState } from 'react';

interface TopicCardProps {
  title: string;
  description: string;
  useCase: string;
  createdInfo: string;
  accessType: 'private' | 'shared';
  thumbnail?: string;
  topics?: Array<{ name: string; percentage: string }>;
  colorPalette?: Array<{ parent: string; child: string; grandchild: string; bg: string }>;
  onEdit?: () => void;
  onMenuClick?: () => void;
  onClick?: () => void;
}

export function TopicCard({
  title,
  description,
  useCase,
  createdInfo,
  accessType,
  thumbnail,
  topics,
  colorPalette,
  onEdit,
  onMenuClick,
  onClick,
}: TopicCardProps) {
  const [menuOpened, setMenuOpened] = useState(false);

  return (
    <Box
      style={{
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        boxShadow: '0px 1px 3px 0px rgba(0,0,0,0.1)',
        border: '1px solid #e9ecef',
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      {/* Title row with menu */}
      <Group gap={8} wrap="nowrap" style={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Text
          size="20px"
          fw={550}
          c="#205ae3"
          lh="1.4"
          style={{ flex: 1 }}
        >
          {title}
        </Text>
        <Menu
          opened={menuOpened}
          onChange={setMenuOpened}
          position="bottom-end"
          offset={4}
          shadow="md"
        >
          <Menu.Target>
            <Box
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpened(!menuOpened);
              }}
              style={{
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 20,
                height: 20,
              }}
            >
              <IconDotsVertical size={16} color="#5d666f" stroke={1.5} />
            </Box>
          </Menu.Target>

          <Menu.Dropdown
            style={{
              padding: 8,
              borderRadius: 8,
              border: '1px solid #e9ecef',
              boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)',
            }}
          >
            <Menu.Item
              leftSection={<IconEdit size={16} stroke={1.5} />}
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpened(false);
                onEdit?.();
              }}
              style={{
                fontSize: 14,
                padding: '8px 12px',
                borderRadius: 6,
              }}
            >
              Edit
            </Menu.Item>
            <Menu.Item
              leftSection={<IconClockHour4 size={16} stroke={1.5} />}
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpened(false);
              }}
              style={{
                fontSize: 14,
                padding: '8px 12px',
                borderRadius: 6,
              }}
            >
              View change log
            </Menu.Item>
            <Menu.Item
              leftSection={<IconTrash size={16} stroke={1.5} />}
              color="red"
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpened(false);
              }}
              style={{
                fontSize: 14,
                padding: '8px 12px',
                borderRadius: 6,
              }}
            >
              Delete
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>

      {/* Description */}
      <Text size="14px" fw={400} c="#5d666f" lh="1.5">
        {description}
      </Text>

      {/* Metadata */}
      <Box style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 'auto' }}>
        {/* Access type */}
        <Group gap={6}>
          <Box style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image src="/lock-icon.svg" alt="" width={12} height={12} />
          </Box>
          <Text size="12px" fw={400} c="#5d666f" lh="1.55">
            {accessType === 'private' ? 'Private' : 'Shared'}
          </Text>
        </Group>

        {/* Use case */}
        <Group gap={6}>
          <IconBriefcase size={16} color="#5d666f" stroke={1.5} />
          <Text size="12px" fw={400} c="#5d666f" lh="1.55">
            {useCase}
          </Text>
        </Group>

        {/* Created info */}
        <Group gap={6}>
          <IconHistory size={16} color="#5d666f" stroke={1.5} />
          <Text size="12px" fw={400} c="#5d666f" lh="1.55">
            {createdInfo}
          </Text>
        </Group>
      </Box>
    </Box>
  );
}
