'use client';

import React from 'react';
import {
  Box,
  Grid,
  Button,
  Snackbar,
  Alert,
  TextField,
  Card,
  CardContent,
  Container,
  Paper,
} from '@mui/material';
import { Save as SaveIcon, Preview as PreviewIcon } from '@mui/icons-material';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useFormBuilder } from '@/lib/store';
import ComponentPalette from './ComponentPalette';
import FormCanvas from './FormCanvas';
import PropertyPanel from './PropertyPanel';
import GlobalNavigation from './GlobalNavigation';
import { FORM_COMPONENTS } from '@/lib/constants';

export default function FormBuilderLayout() {
  const { 
    state, 
    addElement, 
    reorderElements,
    generateFormSchema,
    setFormTitle,
    setFormDescription
  } = useFormBuilder();
  
  const { elements, formTitle, formDescription } = state;
  
  const [snackbar, setSnackbar] = React.useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'warning';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 3, // Reduced distance for more responsive drag
        tolerance: 5, // Add tolerance for better detection
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    console.log('Drag started:', active.id, active.data.current);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    
    // Provide visual feedback for valid drop targets
    if (over && active.data.current?.type === 'component' && over.id === 'canvas') {
      // This will trigger the visual feedback in FormCanvas
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    try {
      // Handle component drop from palette to canvas
      if (active.data.current?.type === 'component' && over.id === 'canvas') {
        const componentType = active.data.current.componentType;
        
        if (!componentType || typeof componentType !== 'string') {
          throw new Error('Invalid component type');
        }

        // Validate component type exists
        const componentDef = FORM_COMPONENTS.find(c => c.type === componentType);
        if (!componentDef) {
          throw new Error(`Unknown component type: ${componentType}`);
        }

        addElement(componentType);
        
        setSnackbar({
          open: true,
          message: `${componentDef.label} added to form`,
          severity: 'success',
        });
        return;
      }

      // Handle reordering within canvas
      if (active.id !== over.id && over.id !== 'canvas') {
        const oldIndex = elements.findIndex(el => el.id === active.id);
        const newIndex = elements.findIndex(el => el.id === over.id);

        // Only reorder if both elements are found and they're different
        if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
          reorderElements(oldIndex, newIndex);
          
          setSnackbar({
            open: true,
            message: 'Elements reordered successfully',
            severity: 'success',
          });
        } else if (oldIndex === -1 || newIndex === -1) {
          // Log the issue for debugging but don't throw error
          console.warn('Element not found for reordering:', {
            activeId: active.id,
            overId: over.id,
            oldIndex,
            newIndex,
            elementIds: elements.map(el => el.id)
          });
        }
      }
    } catch (error) {
      console.error('Drag and drop error:', error);
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'An error occurred during drag and drop',
        severity: 'error',
      });
    }
  };

  const handleSave = async () => {
    try {
      if (elements.length === 0) {
        setSnackbar({
          open: true,
          message: 'Please add at least one element to the form before saving',
          severity: 'warning',
        });
        return;
      }

      const formSchema = generateFormSchema();

      // Validate form schema
      if (!formSchema.id || !formSchema.title || !formSchema.json.pages[0]?.elements) {
        throw new Error('Invalid form schema generated');
      }

      // Save to API
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formSchema),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to save form');
      }

      await response.json();
      
      setSnackbar({
        open: true,
        message: 'Form saved successfully!',
        severity: 'success',
      });
    } catch (error) {
      console.error('Save error:', error);
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'Error saving form',
        severity: 'error',
      });
    }
  };

  const handlePreview = () => {
    try {
      if (elements.length === 0) {
        setSnackbar({
          open: true,
          message: 'Please add at least one element to preview the form',
          severity: 'warning',
        });
        return;
      }

      const formSchema = generateFormSchema();

      // Validate form schema
      if (!formSchema.id || !formSchema.title || !formSchema.json.pages[0]?.elements) {
        throw new Error('Invalid form schema generated');
      }

      // Store in session storage for preview
      sessionStorage.setItem('preview_form', JSON.stringify(formSchema));
      window.open('/forms/preview', '_blank');
      
      setSnackbar({
        open: true,
        message: 'Preview opened in new tab',
        severity: 'success',
      });
    } catch (error) {
      console.error('Preview error:', error);
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'Error opening preview',
        severity: 'error',
      });
    }
  };

  return (
    <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
      <Container maxWidth="xl" sx={{ flex: 1, py: 3, px: { xs: 1, sm: 2 } }}>
        {/* Action Buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mb: 3 }}>
          <Button
            variant="outlined"
            startIcon={<PreviewIcon />}
            onClick={handlePreview}
            sx={{ 
              textTransform: 'none',
              fontWeight: 500,
              px: 3
            }}
          >
            Preview
          </Button>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            sx={{ 
              textTransform: 'none',
              fontWeight: 500,
              px: 3
            }}
          >
            Save Form
          </Button>
        </Box>

        {/* Form Title and Description Editor - Google Forms Style */}
        <Card sx={{ mb: 4, backgroundColor: 'background.paper', boxShadow: 2 }}>
          <CardContent sx={{ p: 4 }}>
            <TextField
              fullWidth
              variant="standard"
              placeholder="Untitled form"
              value={formTitle}
              onChange={(e) => setFormTitle(e.target.value)}
              sx={{
                '& .MuiInputBase-input': {
                  fontSize: '2rem',
                  fontWeight: 400,
                  color: 'text.primary',
                  '&::placeholder': {
                    color: 'text.secondary',
                    opacity: 0.7,
                  },
                },
                '& .MuiInput-underline:before': {
                  borderBottom: 'none',
                },
                '& .MuiInput-underline:after': {
                  borderBottom: 'none',
                },
                '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
                  borderBottom: 'none',
                },
              }}
            />
            <TextField
              fullWidth
              variant="standard"
              placeholder="Form description"
              value={formDescription}
              onChange={(e) => setFormDescription(e.target.value)}
              sx={{
                mt: 2,
                '& .MuiInputBase-input': {
                  fontSize: '1rem',
                  color: 'text.secondary',
                  '&::placeholder': {
                    color: 'text.secondary',
                    opacity: 0.5,
                  },
                },
                '& .MuiInput-underline:before': {
                  borderBottom: 'none',
                },
                '& .MuiInput-underline:after': {
                  borderBottom: 'none',
                },
                '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
                  borderBottom: 'none',
                },
              }}
            />
          </CardContent>
        </Card>

        {/* Main Builder Area */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <Grid container spacing={3} sx={{ height: 'calc(100vh - 300px)', minHeight: 600 }}>
            {/* Component Palette */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Paper 
                elevation={1} 
                sx={{ 
                  height: '100%',
                  borderRadius: 2,
                  overflow: 'hidden'
                }}
              >
                <ComponentPalette />
              </Paper>
            </Grid>

            {/* Form Canvas */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper 
                elevation={1} 
                sx={{ 
                  height: '100%',
                  borderRadius: 2,
                  overflow: 'hidden'
                }}
              >
                <SortableContext
                  items={elements.map(el => el.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <FormCanvas />
                </SortableContext>
              </Paper>
            </Grid>

            {/* Property Panel */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Paper 
                elevation={1} 
                sx={{ 
                  height: '100%',
                  borderRadius: 2,
                  overflow: 'hidden'
                }}
              >
                <PropertyPanel />
              </Paper>
            </Grid>
          </Grid>
        </DndContext>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </GlobalNavigation>
  );
}
