'use client';

import { Box, Text } from '@mantine/core';
import Image from 'next/image';

interface SuccessToastProps {
  message: string;
}

export function SuccessToast({ message }: SuccessToastProps) {
  return (
    <Box
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        paddingLeft: 4,
        paddingRight: 12,
        paddingTop: 4,
        paddingBottom: 4,
      }}
    >
      {/* Green accent bar on the left */}
      <Box
        style={{
          display: 'flex',
          alignItems: 'center',
          alignSelf: 'stretch',
        }}
      >
        <Box
          style={{
            width: 6,
            height: '100%',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Image
            src="/toast-accent-green.svg"
            alt=""
            fill
            style={{
              display: 'block',
              maxWidth: 'none',
            }}
          />
        </Box>
      </Box>

      {/* Message text */}
      <Box
        style={{
          display: 'flex',
          flex: '1 0 0',
          alignItems: 'center',
          alignSelf: 'stretch',
        }}
      >
        <Box
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flex: '1 0 0',
            height: '100%',
            paddingTop: 8,
            paddingBottom: 8,
          }}
        >
          <Text
            size="14px"
            fw={550}
            c="#25252a"
            lh="1.55"
            style={{
              fontFamily: 'Inter, sans-serif',
              width: '100%',
            }}
          >
            {message}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
