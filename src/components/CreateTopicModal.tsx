'use client';

import { Modal, TextInput, Textarea, Radio, Group, Button, Box, Text, Popover, Stack, MultiSelect } from '@mantine/core';
import { DatePicker } from '@mantine/dates';
import { IconCalendar, IconChevronDown, IconX } from '@tabler/icons-react';
import { useState } from 'react';
import dayjs from 'dayjs';
import Image from 'next/image';

interface CreateTopicModalProps {
  opened: boolean;
  onClose: () => void;
  onNext: (data: {
    topicName: string;
    description: string;
    accessType: string;
    useCases: string[];
    dateRange: [Date | null, Date | null];
    selectedPreset: string;
  }) => void;
  initialData?: {
    topicName: string;
    useCase: string;
    dateRange: string;
    accessType: 'private' | 'shared';
  };
  isEditMode?: boolean;
  usedUseCases?: string[];
}

type DateRange = [Date | null, Date | null];

export function CreateTopicModal({ opened, onClose, onNext, initialData, isEditMode = false, usedUseCases = [] }: CreateTopicModalProps) {
  const [topicName, setTopicName] = useState(initialData?.topicName || '');
  const [description, setDescription] = useState('');
  const [useCases, setUseCases] = useState<string[]>(
    initialData?.useCase ? initialData.useCase.split(', ') : []
  );
  const [dateRange, setDateRange] = useState<DateRange>([
    dayjs().subtract(365, 'days').toDate(),
    dayjs().toDate(),
  ]);
  const [selectedPreset, setSelectedPreset] = useState(initialData?.dateRange || 'Last 365 days');
  const [accessType, setAccessType] = useState(initialData?.accessType || 'shared');
  const [pickerOpened, setPickerOpened] = useState(false);

  // Validation state
  const [errors, setErrors] = useState({
    topicName: false,
    useCases: false,
  });

  const handlePresetClick = (preset: string) => {
    const today = dayjs();
    let range: DateRange = [null, null];

    switch (preset) {
      case 'last 90 days':
        range = [today.subtract(90, 'days').toDate(), today.toDate()];
        break;
      case 'Last 180 days':
        range = [today.subtract(180, 'days').toDate(), today.toDate()];
        break;
      case 'Last 365 days':
        range = [today.subtract(365, 'days').toDate(), today.toDate()];
        break;
    }

    setDateRange(range);
    setSelectedPreset(preset);
  };

  const handleNext = () => {
    // Validate mandatory fields
    const newErrors = {
      topicName: !topicName.trim(),
      useCases: useCases.length === 0,
    };

    setErrors(newErrors);

    // If any errors, don't proceed
    if (newErrors.topicName || newErrors.useCases) {
      return;
    }

    onNext({
      topicName,
      description,
      accessType,
      useCases,
      dateRange,
      selectedPreset,
    });

    // Reset errors on close
    setErrors({ topicName: false, useCases: false });
    onClose();
  };

  const formatDateRange = () => {
    if (!dateRange[0] || !dateRange[1]) return 'Select date range';
    const start = dayjs(dateRange[0]).format('MMMM D, YYYY');
    const end = dayjs(dateRange[1]).format('MMMM D, YYYY');
    const presetText = selectedPreset ? ` (${selectedPreset})` : '';
    return `${start} - ${end}${presetText}`;
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={
        <Text size="18px" fw={500} c="#212121">
          {isEditMode ? 'Update Topic discovery' : 'Create Topic discovery'}
        </Text>
      }
      size={800}
      padding={32}
      radius={16}
      centered
      overlayProps={{
        opacity: 0.5,
        blur: 3,
      }}
    >
      <Box style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Topic discovery name - MANDATORY */}
        <Box style={{ maxWidth: 600 }}>
          <Text size="12px" fw={650} c="#25252a" mb={6}>
            Topic discovery name *
          </Text>
          <TextInput
            placeholder="Specify a name"
            value={topicName}
            onChange={(e) => {
              setTopicName(e.target.value);
              if (errors.topicName && e.target.value.trim()) {
                setErrors({ ...errors, topicName: false });
              }
            }}
            required
            error={errors.topicName}
            styles={{
              input: {
                backgroundColor: 'white',
                border: errors.topicName ? '1px solid #ffc9c9' : '1px solid #dee5eb',
                height: 36,
                fontSize: 14,
                borderRadius: 8,
              },
            }}
          />
          {errors.topicName && (
            <Text size="12px" fw={425} c="#f03e3e" lh="1.55" mt={6}>
              required field
            </Text>
          )}
        </Box>

        {/* Topic discovery description - OPTIONAL */}
        <Box style={{ maxWidth: 600 }}>
          <Text size="12px" fw={650} c="#25252a" mb={6}>
            Topic discovery description
          </Text>
          <Textarea
            placeholder="Specify a description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            minRows={4}
            styles={{
              input: {
                backgroundColor: 'white',
                border: '1px solid #dee5eb',
                fontSize: 14,
                borderRadius: 8,
              },
            }}
          />
        </Box>

        {/* Specify use-cases - MANDATORY */}
        <Box style={{ maxWidth: 600 }}>
          <Group gap={4} mb={6}>
            <Box style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="/briefcase-icon.svg" alt="" width={16} height={16} />
            </Box>
            <Text size="12px" fw={650} c="#25252a">
              Specify use-cases*
            </Text>
          </Group>
          <Text size="12px" fw={425} c="#5d666f" mb={6}>
            Each use-case can only be assigned to one topic
          </Text>
          <MultiSelect
            data={[
              { value: 'Baggage', label: 'Baggage', disabled: usedUseCases.includes('Baggage') && !useCases.includes('Baggage') },
              { value: 'Refunds', label: 'Refunds', disabled: usedUseCases.includes('Refunds') && !useCases.includes('Refunds') },
              { value: 'Billing', label: 'Billing', disabled: usedUseCases.includes('Billing') && !useCases.includes('Billing') },
              { value: 'Support', label: 'Support', disabled: usedUseCases.includes('Support') && !useCases.includes('Support') },
              { value: 'Technical', label: 'Technical', disabled: usedUseCases.includes('Technical') && !useCases.includes('Technical') },
            ]}
            value={useCases}
            onChange={(value) => {
              setUseCases(value);
              if (errors.useCases && value.length > 0) {
                setErrors({ ...errors, useCases: false });
              }
            }}
            hidePickedOptions
            rightSection={<IconChevronDown size={16} />}
            error={errors.useCases}
            styles={{
              input: {
                backgroundColor: 'white',
                border: errors.useCases ? '1px solid #ffc9c9' : '1px solid #dee5eb',
                minHeight: 36,
                fontSize: 14,
                borderRadius: 8,
                padding: '7px 12px',
              },
              pill: {
                backgroundColor: '#ebf0f5',
                color: '#25252a',
                fontSize: 12,
                fontWeight: 550,
                height: 22,
                padding: '0 8px',
              },
            }}
          />
          {errors.useCases && (
            <Text size="12px" fw={425} c="#f03e3e" lh="1.55" mt={6}>
              required field
            </Text>
          )}
        </Box>

        {/* Time range - OPTIONAL */}
        <Box style={{ maxWidth: 600 }}>
          <Group gap={4} mb={6}>
            <Box style={{ width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Image src="/calendar-icon.svg" alt="" width={16} height={16} />
            </Box>
            <Text size="12px" fw={650} c="#25252a">
              Time range
            </Text>
          </Group>
          <Text size="12px" fw={425} c="#5d666f" mb={6}>
            Select the time period of data used to identify topics
          </Text>

          <Popover
            width={720}
            position="bottom-start"
            opened={pickerOpened}
            onChange={setPickerOpened}
          >
            <Popover.Target>
              <Box
                onClick={() => setPickerOpened(true)}
                style={{
                  border: '1px solid #ced4da',
                  borderRadius: 8,
                  padding: '10px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  backgroundColor: 'white',
                }}
              >
                <Text size="14px" c="#6c757d">
                  {formatDateRange()}
                </Text>
                <IconCalendar size={16} />
              </Box>
            </Popover.Target>

            <Popover.Dropdown
              style={{
                padding: 8,
                borderRadius: 8,
                boxShadow: '0px 1px 2px 0px rgba(60,64,67,0.3), 0px 1px 30px 0px rgba(33,33,33,0.13)',
              }}
            >
              <Group align="flex-start" gap={18} wrap="nowrap">
                {/* Presets sidebar */}
                <Stack
                  gap={0}
                  style={{
                    borderRight: '1px solid #ced4da',
                    paddingLeft: 12,
                    paddingRight: 1,
                    minWidth: 140,
                  }}
                >
                  {['last 90 days', 'Last 180 days', 'Last 365 days'].map((preset) => (
                    <Box
                      key={preset}
                      onClick={() => handlePresetClick(preset)}
                      style={{
                        padding: '10px 16px',
                        cursor: 'pointer',
                        backgroundColor: selectedPreset === preset ? '#f1f3f5' : 'transparent',
                        borderRadius: 2,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Text size="14px" c="#212121">
                        {preset}
                      </Text>
                    </Box>
                  ))}
                </Stack>

                {/* Date picker */}
                <Box>
                  <DatePicker
                    type="range"
                    value={dateRange}
                    onChange={(value) => {
                      setDateRange(value);
                      setSelectedPreset('');
                    }}
                    numberOfColumns={2}
                    defaultDate={dateRange[0] || undefined}
                    styles={{
                      calendar: {
                        border: 'none',
                      },
                      calendarHeader: {
                        fontSize: 14,
                      },
                      calendarHeaderControl: {
                        fontSize: 14,
                      },
                      calendarHeaderLevel: {
                        fontSize: 14,
                      },
                      weekday: {
                        fontSize: 14,
                        opacity: 0.3,
                      },
                      day: {
                        fontSize: 14,
                        '&[data-selected]': {
                          backgroundColor: '#304ffe',
                          color: 'white',
                        },
                        '&[data-in-range]': {
                          backgroundColor: '#f1f5fe',
                          color: '#212121',
                        },
                        '&[data-weekend]': {
                          color: '#fa5252',
                        },
                      },
                    }}
                  />
                </Box>
              </Group>
            </Popover.Dropdown>
          </Popover>
        </Box>

        {/* Access type - MANDATORY */}
        <Box style={{ maxWidth: 600 }}>
          <Text size="12px" fw={650} c="#212121" mb={8}>
            Who can access this automation *
          </Text>
          <Radio.Group value={accessType} onChange={setAccessType}>
            <Group gap={8} style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
              <Radio
                value="private"
                label={
                  <Text size="12px" fw={550}>
                    <span style={{ color: '#212121' }}>Private </span>
                    <span style={{ color: '#868e96' }}>(only visible to me)</span>
                  </Text>
                }
                styles={{
                  radio: {
                    borderColor: '#ced4da',
                    '&:checked': {
                      borderColor: '#304ffe',
                      borderWidth: 4,
                    },
                  },
                }}
              />
              <Radio
                value="shared"
                label={
                  <Text size="12px" fw={550}>
                    <span style={{ color: '#212121' }}>Shared </span>
                    <span style={{ color: '#868e96' }}>(Topic Discovery users can see and edit it)</span>
                  </Text>
                }
                styles={{
                  radio: {
                    borderColor: '#ced4da',
                    '&:checked': {
                      borderColor: '#304ffe',
                      borderWidth: 4,
                    },
                  },
                }}
              />
            </Group>
          </Radio.Group>
        </Box>

        {/* Action buttons */}
        <Group justify="flex-end" gap={16}>
          <Button
            variant="transparent"
            c="#304ffe"
            fw={500}
            size="md"
            onClick={onClose}
            styles={{
              root: {
                fontSize: 14,
                padding: 0,
                height: 'auto',
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleNext}
            style={{
              backgroundColor: '#205ae3',
              height: 42,
              fontSize: 16,
              fontWeight: 550,
              borderRadius: 8,
              paddingLeft: 24,
              paddingRight: 24,
            }}
          >
            {isEditMode ? 'Update' : 'Next'}
          </Button>
        </Group>
      </Box>
    </Modal>
  );
}
