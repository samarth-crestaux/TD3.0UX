'use client';

import { Box, Group, Text } from '@mantine/core';
import { IconChevronDown } from '@tabler/icons-react';
import Image from 'next/image';

export function Navigation() {
  return (
    <Box
      style={{
        width: 80,
        height: '100vh',
        backgroundColor: '#001529',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
      }}
    >
      {/* Logo Area */}
      <Box
        style={{
          height: 65,
          width: 80,
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <Image
          alt="Logo"
          src="/logo-nav.svg"
          width={80}
          height={65}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
          }}
        />
      </Box>

      {/* Workspace Selector */}
      <Box
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingBottom: 10,
          paddingLeft: 12,
          paddingRight: 12,
        }}
      >
        <Box
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '11px 9px',
            borderRadius: 6,
            width: 56,
            cursor: 'pointer',
          }}
        >
          <Text size="14px" c="white" fw={400}>
            Vo
          </Text>
          <Box
            style={{
              width: 12,
              height: 12,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Box style={{ transform: 'rotate(-90deg)', opacity: 0.5 }}>
              <Image alt="" src="/nav-chevron.svg" width={12} height={12} />
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Bell Notification */}
      <Box
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          width: 80,
        }}
      >
        <Image alt="Notifications" src="/nav-bell.svg" width={18} height={18} />
      </Box>

      {/* Navigation Icons */}
      <Box style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Metrics */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Metrics" src="/nav-metrics.svg" width={16} height={16} />
        </Box>

        {/* Conversation */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Conversations" src="/nav-conversation.svg" width={16} height={16} />
        </Box>

        {/* Opera/Users */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Users" src="/nav-users.svg" width={16} height={16} />
        </Box>

        {/* Rocket */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Rocket" src="/nav-rocket.svg" width={16} height={16} />
        </Box>

        {/* QA Icon */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="QA" src="/nav-qa.svg" width={16} height={16} />
        </Box>

        {/* Admin */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Admin" src="/nav-admin.svg" width={14} height={14} />
        </Box>

        {/* Robot */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="AI" src="/nav-robot.svg" width={20} height={20} />
        </Box>

        {/* Wrench/Settings */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Settings" src="/nav-settings.svg" width={16} height={16} />
        </Box>

        {/* Help Circle */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Image alt="Help" src="/nav-help.svg" width={16} height={16} />
        </Box>

        {/* Power */}
        <Box style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 80 }}>
          <Box style={{ transform: 'rotate(90deg)' }}>
            <Image alt="Power" src="/nav-power.svg" width={16} height={16} />
          </Box>
        </Box>
      </Box>

      {/* Collapse Button */}
      <Box
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: 80,
          height: 56,
          backgroundColor: '#06213f',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10px 12px',
        }}
      >
        <Box style={{ transform: 'rotate(180deg)' }}>
          <Image alt="Collapse" src="/nav-chevron.svg" width={18} height={18} />
        </Box>
      </Box>
    </Box>
  );
}
