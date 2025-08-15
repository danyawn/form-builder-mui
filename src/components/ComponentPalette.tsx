'use client';

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  IconButton,
} from '@mui/material';
import { useDraggable } from '@dnd-kit/core';
import { Add as AddIcon } from '@mui/icons-material';
import { FORM_COMPONENTS } from '@/lib/constants';
import { useFormBuilder } from '@/lib/store';

interface DraggableComponentProps {
  component: typeof FORM_COMPONENTS[0];
}

function DraggableComponent({ component }: DraggableComponentProps) {
  const { addElement } = useFormBuilder();
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `component-${component.type}`,
    data: {
      type: 'component',
      componentType: component.type,
    },
  });

  const handleClickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addElement(component.type);
    // Show a brief visual feedback
    const button = e.currentTarget as HTMLElement;
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
      button.style.transform = 'scale(1)';
    }, 150);
  };

  return (
    <ListItem
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      disablePadding
      sx={{
        opacity: isDragging ? 0.6 : 1,
        cursor: 'grab',
        transition: 'all 0.15s ease',
        '&:active': {
          cursor: 'grabbing',
        },
        '&:hover': {
          transform: 'translateY(-1px)',
        },
      }}
    >
      <ListItemButton
        sx={{
          borderRadius: 1,
          mb: 0.5,
          transition: 'all 0.15s ease',
          '&:hover': {
            backgroundColor: 'action.hover',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          },
        }}
      >
        <ListItemIcon sx={{ minWidth: 40 }}>
          <Typography variant="h6">{component.icon}</Typography>
        </ListItemIcon>
        <ListItemText
          primary={component.label}
          primaryTypographyProps={{
            variant: 'body2',
            fontWeight: 500,
          }}
        />
        <Tooltip title="Click to add quickly">
          <IconButton
            size="small"
            onClick={handleClickAdd}
            sx={{
              opacity: 0.7,
              '&:hover': {
                opacity: 1,
                backgroundColor: 'primary.light',
                color: 'primary.contrastText',
              },
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </ListItemButton>
    </ListItem>
  );
}

export default function ComponentPalette() {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <CardContent sx={{ p: 2, pb: 1 }}>
        <Typography variant="h6" gutterBottom>
          Components
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Drag to canvas or click + to add quickly
        </Typography>
      </CardContent>
      <Divider />
      <Box sx={{ flex: 1, overflow: 'auto' }}>
        <List sx={{ p: 1 }}>
          {FORM_COMPONENTS.map((component) => (
            <DraggableComponent key={component.type} component={component} />
          ))}
        </List>
      </Box>
    </Card>
  );
}
