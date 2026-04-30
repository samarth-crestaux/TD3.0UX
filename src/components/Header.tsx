'use client';

import { Box, Group, Tabs, Avatar, Menu, Text } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';

export function Header() {
  return (
    <Box
      style={{
        backgroundColor: 'white',
        borderBottom: '1px solid #dee2e6',
      }}
    >
      <Box style={{ padding: '24px 32px 0' }}>
        {/* Top Section */}
        <Group justify="space-between" mb={20}>
          <Text size="24px" fw={600} c="#212121">
            Discovery
          </Text>

          <Menu shadow="md" width={200}>
            <Menu.Target>
              <Group gap={8} style={{ cursor: 'pointer' }}>
                <Avatar
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ben"
                  size={30}
                  radius="xl"
                />
                <Text size="13px" c="#212121">
                  Ben Gross
                </Text>
                <IconChevronDown size={18} opacity={0.5} />
              </Group>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Item>Profile</Menu.Item>
              <Menu.Item>Settings</Menu.Item>
              <Menu.Divider />
              <Menu.Item color="red">Logout</Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>

        {/* Tabs */}
        <Tabs defaultValue="topics" variant="unstyled">
          <Tabs.List style={{ gap: 16 }}>
            <Tabs.Tab
              value="topics"
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: '#304ffe',
                borderBottom: '3px solid #304ffe',
                paddingBottom: 12,
              }}
            >
              Topics
            </Tabs.Tab>
            <Tabs.Tab
              value="questions"
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: '#495057',
                paddingBottom: 12,
              }}
            >
              Top Questions & Answers
            </Tabs.Tab>
            <Tabs.Tab
              value="automations"
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: '#495057',
                paddingBottom: 12,
              }}
            >
              Automations
            </Tabs.Tab>
          </Tabs.List>
        </Tabs>
      </Box>
    </Box>
  );
}
