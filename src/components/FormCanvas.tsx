'use client';

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Delete as DeleteIcon } from '@mui/icons-material';
import { useDroppable } from '@dnd-kit/core';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useFormBuilder } from '@/lib/store';
import { FormElement } from '@/lib/types';
import { FORM_COMPONENTS } from '@/lib/constants';

interface FormElementItemProps {
  element: FormElement;
}

function FormElementItem({ element }: FormElementItemProps) {
  const { selectElement, deleteElement, state } = useFormBuilder();
  const { selectedElement } = state;

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: element.id,
  });

  const isSelected = selectedElement?.id === element.id;
  const componentDef = FORM_COMPONENTS.find(c => c.type === element.type);

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleClick = () => {
    selectElement(element);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteElement(element.id);
  };

  return (
    <Paper
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      sx={{
        p: 2,
        mb: 2,
        cursor: 'grab',
        border: '2px solid',
        borderColor: isSelected ? 'primary.main' : 'transparent',
        backgroundColor: isSelected ? 'action.selected' : 'background.paper',
        borderRadius: 2,
        boxShadow: isSelected ? 2 : 1,
        transition: 'all 0.15s ease',
        position: 'relative',
        '&:hover': {
          borderColor: 'primary.light',
          backgroundColor: 'action.hover',
          boxShadow: 3,
          transform: 'translateY(-1px)',
        },
        '&:active': {
          cursor: 'grabbing',
          transform: 'translateY(0px)',
        },
        '&[data-dragging="true"]': {
          opacity: 0.9,
          transform: 'rotate(1deg) scale(1.03)',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
          zIndex: 1000,
          borderColor: 'primary.main',
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: '-8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '30px',
          height: '4px',
          backgroundColor: 'primary.main',
          borderRadius: '2px',
          opacity: 0,
          transition: 'opacity 0.2s ease',
        },
        '&:hover::before': {
          opacity: 0.6,
        },
      }}
      onClick={handleClick}
      data-dragging={isDragging}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="h6">{componentDef?.icon}</Typography>
          <Box>
            <Typography variant="subtitle1" fontWeight={500}>
              {element.title}
              {element.isRequired && (
                <Typography component="span" color="error.main" sx={{ ml: 0.5 }}>
                  *
                </Typography>
              )}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {componentDef?.label}
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Delete element">
          <IconButton
            size="small"
            onClick={handleDelete}
            sx={{
              opacity: 0.7,
              '&:hover': {
                opacity: 1,
                color: 'error.main',
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Paper>
  );
}

export default function FormCanvas() {
  const { state } = useFormBuilder();
  const { elements } = state;

  const { setNodeRef, isOver, active } = useDroppable({
    id: 'canvas',
  });

  // Check if we're dragging a component from the palette
  const isDraggingComponent = active?.data.current?.type === 'component';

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
          Form Canvas
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {elements.length === 0 
            ? 'Drag components here to build your form'
            : `${elements.length} element${elements.length !== 1 ? 's' : ''} in form`
          }
        </Typography>
      </CardContent>
      <Box
        ref={setNodeRef}
        sx={{
          flex: 1,
          p: 2,
          pt: 1,
          overflow: 'auto',
          backgroundColor: isOver && isDraggingComponent ? 'action.hover' : 'transparent',
          border: '2px dashed',
          borderColor: isOver && isDraggingComponent ? 'primary.main' : 'transparent',
          borderRadius: 1,
          mx: 2,
          mb: 2,
          minHeight: 200,
          transition: 'all 0.15s ease',
          position: 'relative',
          transform: isOver && isDraggingComponent ? 'scale(1.01)' : 'scale(1)',
          boxShadow: isOver && isDraggingComponent ? '0 4px 20px rgba(25, 118, 210, 0.15)' : 'none',
          '@keyframes pulse': {
            '0%': {
              opacity: 0.4,
              transform: 'scale(1)',
            },
            '50%': {
              opacity: 0.8,
              transform: 'scale(1.05)',
            },
            '100%': {
              opacity: 0.4,
              transform: 'scale(1)',
            },
          },
        }}
      >
        {elements.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: 'text.secondary',
            }}
          >
            <Typography variant="body2" textAlign="center">
              {isOver && isDraggingComponent 
                ? 'Drop here to add component' 
                : 'Drop components here to start building your form'
              }
            </Typography>
          </Box>
        ) : (
          <>
            {/* Drop zone indicator when dragging over existing elements */}
            {isOver && isDraggingComponent && (
              <Box
                sx={{
                  p: 3,
                  mb: 2,
                  border: '2px dashed',
                  borderColor: 'primary.main',
                  borderRadius: 2,
                  backgroundColor: 'primary.light',
                  opacity: 0.6,
                  textAlign: 'center',
                  transform: 'scale(1.02)',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(25, 118, 210, 0.25)',
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'primary.main',
                    opacity: 0.2,
                    animation: 'pulse 1.5s infinite',
                  },
                }}
              >
                <Typography variant="body1" color="primary.main" fontWeight={600}>
                  Drop here to add component
                </Typography>
                <Typography variant="body2" color="primary.main" sx={{ mt: 0.5 }}>
                  Or click the + button for quick add
                </Typography>
              </Box>
            )}
            
            {/* Render elements with drop indicators between them */}
            {elements.map((element, _index) => (
              <React.Fragment key={element.id}>
                {/* Drop indicator between elements */}
                {isOver && isDraggingComponent && (
                  <Box
                    sx={{
                      height: '4px',
                      mb: 2,
                      backgroundColor: 'primary.main',
                      borderRadius: '2px',
                      transform: 'scaleX(0.8)',
                      transition: 'all 0.2s ease',
                      animation: 'pulse 1s infinite',
                    }}
                  />
                )}
                <FormElementItem element={element} />
              </React.Fragment>
            ))}
          </>
        )}
      </Box>
    </Card>
  );
}
