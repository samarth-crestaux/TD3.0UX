'use client';

import { Box } from '@mantine/core';
import { Navigation } from './Navigation';
import { TopicHeader } from './TopicHeader';
import { TopicToolbar } from './TopicToolbar';
import Image from 'next/image';

interface LoadingStateProps {
  topicName: string;
  useCase: string;
  dateRange: string;
  accessType: 'private' | 'shared';
  onClose: () => void;
}

export function LoadingState({ topicName, useCase, dateRange, accessType, onClose }: LoadingStateProps) {
  return (
    <Box style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Navigation Sidebar */}
      <Navigation />

      {/* Main Content */}
      <Box style={{ marginLeft: 80, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Section */}
        <Box style={{ backgroundColor: 'white' }}>
          {/* Header */}
          <TopicHeader
            topicName={topicName}
            accessType={accessType}
            useCase={useCase}
            dateRange={dateRange}
            onClose={onClose}
            onSave={() => console.log('Save clicked')}
          />

          {/* Toolbar */}
          <TopicToolbar topicName={topicName} selectedCount={0} onClearSelection={() => {}} />
        </Box>

        {/* Loading Body */}
        <Box
          style={{
            backgroundColor: '#f8f9fa',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid #f1f3f5',
          }}
        >
          <Image
            src="/loading-spinner.gif"
            alt="Loading"
            width={54}
            height={54}
            unoptimized
          />
        </Box>
      </Box>
    </Box>
  );
}
