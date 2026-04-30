'use client';

import { useState } from 'react';
import { Box, Button, TextInput } from '@mantine/core';
import { IconPlus, IconSearch } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { Navigation } from '@/components/Navigation';
import { Header } from '@/components/Header';
import { EmptyState } from '@/components/EmptyState';
import { CreateTopicModal } from '@/components/CreateTopicModal';
import { LoadingState } from '@/components/LoadingState';
import { TreeView } from '@/components/TreeView';
import { TopicCard } from '@/components/TopicCard';
import { SuccessToast } from '@/components/SuccessToast';
import { baggageTopics, baggageChildTopics, baggageGrandchildTopics } from '@/data/baggageTaxonomy';
import { type OverlayType } from '@/components/ViewToolbar';
import dayjs from 'dayjs';

// Crests design token - 15 neutral colors
const crestsColors = [
  { parent: '#4E79A7', child: '#A9C3E6', grandchild: '#D4E1F2', bg: '#E8EFF7' },
  { parent: '#F28E2B', child: '#F9CFA3', grandchild: '#FCE7D1', bg: '#FEF4E8' },
  { parent: '#E15759', child: '#F4A3A4', grandchild: '#F9D1D2', bg: '#FCE8E8' },
  { parent: '#76B7B2', child: '#BFE3DF', grandchild: '#DFF1EF', bg: '#E8F5F4' },
  { parent: '#59A14F', child: '#A6D39E', grandchild: '#D3E9CF', bg: '#E8F3E6' },
  { parent: '#EDC948', child: '#F8E7A6', grandchild: '#FBF3D3', bg: '#FDF8E8' },
  { parent: '#B07AA1', child: '#D6B7CC', grandchild: '#EADBE5', bg: '#F3EEF1' },
  { parent: '#FF9DA7', child: '#FFD1D6', grandchild: '#FFE8EA', bg: '#FFF3F5' },
  { parent: '#9C755F', child: '#D1B8AA', grandchild: '#E8DCD4', bg: '#F1EDE9' },
  { parent: '#BAB0AC', child: '#E3DDDA', grandchild: '#F1EEED', bg: '#F5F3F2' },
  { parent: '#86BCB6', child: '#CFE7E3', grandchild: '#E7F3F1', bg: '#EDF7F5' },
  { parent: '#D37295', child: '#EFB6C8', grandchild: '#F7DBE3', bg: '#F9EEF2' },
  { parent: '#8CD17D', child: '#CFF0C8', grandchild: '#E7F7E3', bg: '#F0FAED' },
  { parent: '#B6992D', child: '#E3D49A', grandchild: '#F1EACD', bg: '#F7F2E3' },
  { parent: '#499894', child: '#A6D3CF', grandchild: '#D3E9E7', bg: '#E6F2F1' },
];

interface SavedTopic {
  id: string;
  title: string;
  description: string;
  useCase: string;
  createdInfo: string;
  accessType: 'private' | 'shared';
  dateRange: string;
  thumbnail?: string;
  treeState?: any;
}

export default function TopicsPage() {
  // Track if there are topics (true for showing existing topics)
  const [hasTopics, setHasTopics] = useState(true);
  const [modalOpened, setModalOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showTreeView, setShowTreeView] = useState(false);
  const [treeViewMode, setTreeViewMode] = useState<'view' | 'edit'>('edit');
  const [topicData, setTopicData] = useState<{
    topicName: string;
    useCase: string;
    dateRange: string;
    accessType: 'private' | 'shared';
  } | null>(null);
  const [selectedOverlay, setSelectedOverlay] = useState<OverlayType>('none');

  // Saved topics list
  const [savedTopics, setSavedTopics] = useState<SavedTopic[]>([
    {
      id: '1',
      title: 'Baggage taxonomy',
      description: 'A topic tree to analyze the conversations topics under baggage use-case.',
      useCase: 'Baggage',
      createdInfo: '2 days ago • Ryan Muir',
      accessType: 'private',
      dateRange: 'Last 365 days',
      thumbnail: '/baggage-treemap.svg',
      treeState: {
        topicName: 'Baggage taxonomy',
        useCase: 'Baggage',
        dateRange: 'Last 365 days',
        accessType: 'private',
        topics: baggageTopics,
        childTopics: baggageChildTopics,
        grandchildTopics: baggageGrandchildTopics,
        splitTopics: [],
        splitL2Topics: [],
      },
    },
    {
      id: '2',
      title: 'Billing Department tree',
      description: 'A topic tree to analyze the clusters for incoming reservations',
      useCase: 'Billing',
      createdInfo: '22 days ago • Heli',
      accessType: 'private',
      dateRange: 'Last 365 days',
      thumbnail: '/billing-bubbles.svg',
    },
  ]);

  // Use cases already used in existing topics
  const usedUseCases = Array.from(new Set(savedTopics.map(t => t.useCase)));

  const handleNext = (data: {
    topicName: string;
    description: string;
    accessType: string;
    useCases: string[];
    dateRange: [Date | null, Date | null];
    selectedPreset: string;
  }) => {
    // Format the date range
    const start = dayjs(data.dateRange[0]).format('MMMM D, YYYY');
    const end = dayjs(data.dateRange[1]).format('MMMM D, YYYY');
    const dateRangeText = data.selectedPreset || `${start} - ${end}`;

    setTopicData({
      topicName: data.topicName,
      useCase: data.useCases.join(', '),
      dateRange: dateRangeText,
      accessType: data.accessType as 'private' | 'shared',
    });
    setIsLoading(true);

    // After 4 seconds, transition to tree view
    setTimeout(() => {
      setIsLoading(false);
      setShowTreeView(true);
    }, 4000);
  };

  const handleSave = (treeState: any) => {
    if (!topicData) return;

    // Check if this is an existing topic being updated
    const existingTopicIndex = savedTopics.findIndex(
      t => t.title === topicData.topicName
    );

    if (existingTopicIndex >= 0) {
      // Update existing topic
      const updatedTopics = [...savedTopics];
      updatedTopics[existingTopicIndex] = {
        ...updatedTopics[existingTopicIndex],
        treeState,
        description: `Updated topic tree for ${topicData.useCase}`,
        createdInfo: `Just now • You`,
      };
      setSavedTopics(updatedTopics);
    } else {
      // Add new topic
      const newTopic: SavedTopic = {
        id: Date.now().toString(),
        title: topicData.topicName,
        description: `A topic tree to analyze the clusters for ${topicData.useCase}`,
        useCase: topicData.useCase,
        createdInfo: 'Just now • You',
        accessType: topicData.accessType,
        dateRange: topicData.dateRange,
        treeState,
      };
      setSavedTopics([newTopic, ...savedTopics]);
    }

    // Show success notification
    notifications.show({
      message: (
        <SuccessToast
          message={`Topic "${topicData.topicName}" saved successfully`}
        />
      ),
      color: 'white',
      autoClose: 4000,
      withCloseButton: true,
      styles: {
        root: {
          backgroundColor: 'white',
          border: 'none',
          boxShadow: '0px 2px 8px 0px rgba(0,0,0,0.16)',
          borderRadius: 8,
          padding: 0,
          minWidth: 400,
        },
        description: {
          margin: 0,
          padding: 0,
        },
        closeButton: {
          color: '#25252a',
          width: 18,
          height: 18,
          minWidth: 18,
          minHeight: 18,
          marginRight: 12,
          '&:hover': {
            backgroundColor: 'transparent',
          },
        },
      },
    });

    // Close tree view
    setShowTreeView(false);
    setTopicData(null);
  };

  if (showTreeView && topicData) {
    // Check if this is an existing saved topic
    const existingTopic = savedTopics.find(t => t.title === topicData.topicName);

    // Only use pre-loaded data for existing saved topics, not new ones
    let treeTopics = undefined;
    let treeChildTopics = undefined;
    let treeGrandchildTopics = undefined;

    if (existingTopic && existingTopic.treeState) {
      // For existing saved topics, load their saved tree state
      treeTopics = existingTopic.treeState.topics;
      treeChildTopics = existingTopic.treeState.childTopics;
      treeGrandchildTopics = existingTopic.treeState.grandchildTopics;
    }
    // For new topics, treeTopics/treeChildTopics/treeGrandchildTopics remain undefined
    // so the TreeView will use its default/mock data and user must split to see children

    return (
      <>
        <TreeView
          topicName={topicData.topicName}
          useCase={topicData.useCase}
          dateRange={topicData.dateRange}
          accessType={topicData.accessType}
          mode={treeViewMode}
          overlay={selectedOverlay}
          initialTopics={treeTopics}
          initialChildTopics={treeChildTopics}
          initialGrandchildTopics={treeGrandchildTopics}
          onClose={() => {
            setShowTreeView(false);
            setTopicData(null);
            setTreeViewMode('edit');
          }}
          onEdit={() => {
            if (treeViewMode === 'view') {
              // Switch to edit mode
              setTreeViewMode('edit');
            } else {
              // Open edit modal
              setModalOpened(true);
            }
          }}
          onSave={handleSave}
          onOverlayChange={setSelectedOverlay}
        />
        <CreateTopicModal
          opened={modalOpened}
          onClose={() => {
            setModalOpened(false);
          }}
          onNext={handleNext}
          initialData={topicData ? {
            topicName: topicData.topicName,
            useCase: topicData.useCase,
            dateRange: topicData.dateRange,
            accessType: topicData.accessType,
          } : undefined}
          isEditMode={!!topicData}
          usedUseCases={usedUseCases}
        />
      </>
    );
  }

  if (isLoading && topicData) {
    return (
      <LoadingState
        topicName={topicData.topicName}
        useCase={topicData.useCase}
        dateRange={topicData.dateRange}
        accessType={topicData.accessType}
        onClose={() => {
          setIsLoading(false);
          setShowTreeView(false);
          setTopicData(null);
        }}
      />
    );
  }

  return (
    <Box style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Navigation Sidebar */}
      <Navigation />

      {/* Main Content */}
      <Box style={{ marginLeft: 80, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header */}
        <Header />

        {/* Topics Section */}
        <Box style={{ padding: '20px 40px', flex: 1 }}>
          {/* Table Actions */}
          <Box
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              height: 68,
              paddingTop: 16,
              paddingBottom: 16,
              gap: 8,
            }}
          >
            <Button
              leftSection={<IconPlus size={16} />}
              size="md"
              onClick={() => {
                setTopicData(null);
                setModalOpened(true);
              }}
              style={{
                backgroundColor: '#205ae3',
                height: 36,
                fontSize: 14,
                fontWeight: 550,
              }}
            >
              New Topic discovery
            </Button>

            <Box style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
              <TextInput
                placeholder="Search"
                leftSection={<IconSearch size={16} color="#868e96" stroke={1.5} />}
                disabled={!hasTopics}
                style={{ width: 348 }}
                styles={{
                  input: {
                    backgroundColor: 'white',
                    border: '1px solid #dee2e6',
                    height: 40,
                    fontSize: 14,
                    borderRadius: 8,
                    cursor: hasTopics ? 'text' : 'not-allowed',
                    opacity: hasTopics ? 1 : 0.6,
                    color: '#25252a',
                    '::placeholder': {
                      color: '#868e96',
                    },
                  },
                }}
              />
            </Box>
          </Box>

          {/* Grid / Content Area */}
          <Box
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 24,
            }}
          >
            {savedTopics.map((topic) => (
              <TopicCard
                key={topic.id}
                title={topic.title}
                description={topic.description}
                useCase={topic.useCase}
                createdInfo={topic.createdInfo}
                accessType={topic.accessType}
                thumbnail={topic.thumbnail}
                topics={topic.treeState?.topics}
                colorPalette={crestsColors}
                onClick={() => {
                  // Show tree view in VIEW mode
                  setTopicData({
                    topicName: topic.title,
                    useCase: topic.useCase,
                    dateRange: topic.dateRange,
                    accessType: topic.accessType,
                  });
                  setTreeViewMode('view');
                  setShowTreeView(true);
                }}
                onEdit={() => {
                  // Show tree view in EDIT mode
                  setTopicData({
                    topicName: topic.title,
                    useCase: topic.useCase,
                    dateRange: topic.dateRange,
                    accessType: topic.accessType,
                  });
                  setTreeViewMode('edit');
                  setShowTreeView(true);
                }}
                onMenuClick={() => console.log('Menu clicked')}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Create Topic Modal */}
      <CreateTopicModal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        onNext={handleNext}
        usedUseCases={usedUseCases}
      />
    </Box>
  );
}
