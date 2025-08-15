'use client';

import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  FormControlLabel,
  Switch,
  Button,
  Divider,
  Chip,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
  InputAdornment,
} from '@mui/material';
import { 
  Add as AddIcon, 
  Delete as DeleteIcon,
  ExpandMore as ExpandMoreIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { useFormBuilder } from '@/lib/store';
import { FormElement } from '@/lib/types';
import { FORM_COMPONENTS } from '@/lib/constants';

export default function PropertyPanel() {
  const { state, updateElement } = useFormBuilder();
  const { selectedElement } = state;

  if (!selectedElement) {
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
        <CardContent sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Properties
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Select an element to edit its properties
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const componentDef = FORM_COMPONENTS.find(c => c.type === selectedElement.type);

  const handlePropertyChange = (property: keyof FormElement, value: unknown) => {
    const updatedElement = { ...selectedElement, [property]: value };
    updateElement(updatedElement);
  };

  const handleChoiceAdd = () => {
    const newChoices = [...(selectedElement.choices || []), `Option ${(selectedElement.choices?.length || 0) + 1}`];
    handlePropertyChange('choices', newChoices);
  };

  const handleChoiceDelete = (index: number) => {
    const newChoices = selectedElement.choices?.filter((_, i) => i !== index) || [];
    handlePropertyChange('choices', newChoices);
  };

  const handleChoiceChange = (index: number, value: string) => {
    const newChoices = [...(selectedElement.choices || [])];
    newChoices[index] = value;
    handlePropertyChange('choices', newChoices);
  };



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
          Properties
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {componentDef?.label} - {selectedElement.title}
        </Typography>
      </CardContent>
      <Divider />
      <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          
          {/* Basic Properties Accordion */}
          <Accordion defaultExpanded>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" fontWeight={600}>
                Basic Properties
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Title"
                  value={selectedElement.title}
                  onChange={(e) => handlePropertyChange('title', e.target.value)}
                  size="small"
                  fullWidth
                  helperText="Display name for the field"
                />

                <TextField
                  label="Field Name"
                  value={selectedElement.name}
                  size="small"
                  fullWidth
                  disabled
                  helperText="Field name is managed by the system"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <InfoIcon fontSize="small" color="action" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={selectedElement.isRequired || false}
                      onChange={(e) => handlePropertyChange('isRequired', e.target.checked)}
                    />
                  }
                  label="Required"
                />

                {/* Placeholder for all input types */}
                {(selectedElement.type === 'text' || selectedElement.type === 'textarea' || 
                  selectedElement.type === 'email' || selectedElement.type === 'password' || 
                  selectedElement.type === 'url' || selectedElement.type === 'tel' || 
                  selectedElement.type === 'number') && (
                  <TextField
                    label="Placeholder"
                    value={selectedElement.placeholder || ''}
                    onChange={(e) => handlePropertyChange('placeholder', e.target.value)}
                    size="small"
                    fullWidth
                    helperText="Hint text shown when field is empty"
                  />
                )}
              </Box>
            </AccordionDetails>
          </Accordion>



          {selectedElement.type === 'textarea' && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle2" fontWeight={600}>
                  Text Area Properties
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <TextField
                  label="Rows"
                  type="number"
                  value={selectedElement.rows || 4}
                  onChange={(e) => handlePropertyChange('rows', parseInt(e.target.value) || 4)}
                  size="small"
                  fullWidth
                  slotProps={{
                    htmlInput: {
                      min: 1,
                      max: 20,
                    },
                  }}
                  helperText="Number of visible text lines"
                />
              </AccordionDetails>
            </Accordion>
          )}

          {(selectedElement.type === 'number' || selectedElement.type === 'rating' || selectedElement.type === 'slider') && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle2" fontWeight={600}>
                  Range Properties
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    label="Minimum"
                    type="number"
                    value={selectedElement.min || 0}
                    onChange={(e) => handlePropertyChange('min', parseInt(e.target.value) || 0)}
                    size="small"
                    fullWidth
                  />
                  <TextField
                    label="Maximum"
                    type="number"
                    value={selectedElement.max || 100}
                    onChange={(e) => handlePropertyChange('max', parseInt(e.target.value) || 100)}
                    size="small"
                    fullWidth
                  />
                  {(selectedElement.type === 'number' || selectedElement.type === 'slider') && (
                    <TextField
                      label="Step"
                      type="number"
                      value={selectedElement.step || 1}
                      onChange={(e) => handlePropertyChange('step', parseFloat(e.target.value) || 1)}
                      size="small"
                      fullWidth
                      slotProps={{
                    htmlInput: {
                      min: 0.1,
                      step: 0.1,
                    },
                  }}
                      helperText="Increment value for number inputs"
                    />
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Choices for radio group and dropdown */}
          {(selectedElement.type === 'radiogroup' || selectedElement.type === 'dropdown') && (
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle2" fontWeight={600}>
                  Choice Options
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">
                      Available choices
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<AddIcon />}
                      onClick={handleChoiceAdd}
                      variant="outlined"
                    >
                      Add Choice
                    </Button>
                  </Box>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {selectedElement.choices?.map((choice, index) => (
                      <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TextField
                          value={choice}
                          onChange={(e) => handleChoiceChange(index, e.target.value)}
                          size="small"
                          fullWidth
                          placeholder={`Option ${index + 1}`}
                        />
                        <IconButton
                          size="small"
                          onClick={() => handleChoiceDelete(index)}
                          color="error"
                          disabled={selectedElement.choices?.length === 1}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                  {selectedElement.choices?.length === 0 && (
                    <Alert severity="info" icon={<InfoIcon />}>
                      Add at least one choice option
                    </Alert>
                  )}
                </Box>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Element Info */}
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" fontWeight={600}>
                Element Info
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Chip 
                  label={`Type: ${selectedElement.type}`} 
                  size="small" 
                  variant="outlined" 
                  color="primary"
                />
                <Chip 
                  label={`ID: ${selectedElement.id.slice(0, 8)}...`} 
                  size="small" 
                  variant="outlined" 
                />
                <Chip 
                  label={`Field: ${selectedElement.name}`} 
                  size="small" 
                  variant="outlined" 
                  color="secondary"
                />
              </Box>
            </AccordionDetails>
          </Accordion>
        </Box>
      </Box>
    </Card>
  );
}
