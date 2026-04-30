'use client';

import { Box, Text, Stack } from '@mantine/core';
import Image from 'next/image';

export function EmptyState() {
  return (
    <Stack align="center" justify="center" gap={14} py={60}>
      {/* Illustration */}
      <Box
        style={{
          width: 176,
          height: 176,
          position: 'relative',
        }}
      >
        <Image
          src="/illustration.svg"
          alt="No topics illustration"
          width={176}
          height={176}
          priority
        />
      </Box>

      {/* Text */}
      <Box style={{ width: 450, textAlign: 'center' }}>
        <Text size="14px" c="#636363" lh="20px">
          No topics found!
        </Text>
        <Text size="14px" c="#636363" lh="20px">
          Click &quot;New Topic discovery&quot; button to build your first topic.
        </Text>
      </Box>
    </Stack>
  );
}
