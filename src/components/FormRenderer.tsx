'use client';

import React from 'react';
import {
  Box,
  TextField,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  Select,
  MenuItem,
  Slider,
  Typography,
  Rating,
  Button,
  Paper,
  Divider,
} from '@mui/material';
import { FormElement, FormSchema } from '@/lib/types';
import FieldRowCore from './FieldRowCore';

interface FormRendererProps {
  formSchema: FormSchema;
  onSubmit?: (data: Record<string, unknown>) => void;
  isPreview?: boolean;
}

export default function FormRenderer({ formSchema, onSubmit, isPreview = false }: FormRendererProps) {
  const [formData, setFormData] = React.useState<Record<string, unknown>>({});

  const handleInputChange = (name: string, value: unknown) => {
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  const renderElement = (element: FormElement) => {
    const commonProps = {
      fullWidth: true,
      size: 'medium' as const,
      disabled: isPreview,
      required: element.isRequired,
      error: element.isRequired && !formData[element.name],
      helperText: element.isRequired && !formData[element.name] ? 'This field is required' : '',
    };

    switch (element.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'url':
      case 'tel':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              type={element.type}
              placeholder={element.placeholder}
              value={String(formData[element.name] || '')}
              onChange={(e) => handleInputChange(element.name, e.target.value)}
            />
          </FieldRowCore>
        );

      case 'textarea':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              multiline
              rows={element.rows || 4}
              placeholder={element.placeholder}
              value={String(formData[element.name] || '')}
              onChange={(e) => handleInputChange(element.name, e.target.value)}
            />
          </FieldRowCore>
        );

      case 'number':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              type="number"
              slotProps={{
                htmlInput: {
                  min: element.min,
                  max: element.max,
                  step: element.step,
                },
              }}
              value={String(formData[element.name] || '')}
              onChange={(e) => handleInputChange(element.name, parseFloat(e.target.value) || '')}
            />
          </FieldRowCore>
        );

      case 'date':
      case 'time':
      case 'datetime-local':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              type={element.type}
              slotProps={{
                htmlInput: {
                  placeholder: element.type === 'date' ? 'dd/mm/yyyy' : 
                              element.type === 'time' ? 'hh:mm' : 'dd/mm/yyyy hh:mm',
                },
              }}
              value={String(formData[element.name] || '')}
              onChange={(e) => handleInputChange(element.name, e.target.value)}
            />
          </FieldRowCore>
        );

      case 'radiogroup':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <FormControl fullWidth error={commonProps.error}>
              <RadioGroup
                value={String(formData[element.name] || '')}
                onChange={(e) => handleInputChange(element.name, e.target.value)}
              >
                {element.choices?.map((choice, index) => (
                  <FormControlLabel
                    key={index}
                    value={choice}
                    control={<Radio />}
                    label={choice}
                    disabled={isPreview}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          </FieldRowCore>
        );

      case 'checkbox':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <FormControlLabel
              control={
                <Checkbox
                  checked={Boolean(formData[element.name])}
                  onChange={(e) => handleInputChange(element.name, e.target.checked)}
                  disabled={isPreview}
                />
              }
              label=""
            />
          </FieldRowCore>
        );

      case 'dropdown':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <FormControl fullWidth>
              <Select
                value={String(formData[element.name] || '')}
                onChange={(e) => handleInputChange(element.name, e.target.value)}
                disabled={isPreview}
                displayEmpty
              >
                <MenuItem value="" disabled>
                  Select an option
                </MenuItem>
                {element.choices?.map((choice, index) => (
                  <MenuItem key={index} value={choice}>
                    {choice}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </FieldRowCore>
        );

      case 'rating':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <Rating
              value={Number(formData[element.name]) || 0}
              onChange={(_, value) => handleInputChange(element.name, value)}
              max={element.max || 5}
              disabled={isPreview}
              size="large"
            />
          </FieldRowCore>
        );

      case 'boolean':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <FormControlLabel
              control={
                <Checkbox
                  checked={Boolean(formData[element.name])}
                  onChange={(e) => handleInputChange(element.name, e.target.checked)}
                  disabled={isPreview}
                />
              }
              label=""
            />
          </FieldRowCore>
        );

      case 'slider':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <Slider
              value={Number(formData[element.name]) || element.min || 0}
              onChange={(_, value) => handleInputChange(element.name, value)}
              min={element.min || 0}
              max={element.max || 100}
              step={element.step || 1}
              disabled={isPreview}
              valueLabelDisplay="auto"
            />
          </FieldRowCore>
        );

      case 'file':
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              type="file"
              slotProps={{
                htmlInput: {
                  accept: "*/*",
                },
              }}
              onChange={(e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                handleInputChange(element.name, file);
              }}
            />
          </FieldRowCore>
        );

      case 'comment':
        return (
          <FieldRowCore title={element.title} direction="column" alignItems="flex-start">
            <Typography variant="body1" color="text.secondary">
              {element.title}
            </Typography>
          </FieldRowCore>
        );

      default:
        return (
          <FieldRowCore title={element.title} required={element.isRequired} direction="column" alignItems="flex-start">
            <TextField
              {...commonProps}
              value={String(formData[element.name] || '')}
              onChange={(e) => handleInputChange(element.name, e.target.value)}
            />
          </FieldRowCore>
        );
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Paper elevation={2} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          {formSchema.json.title}
        </Typography>
        {formSchema.description && (
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {formSchema.description}
          </Typography>
        )}
        
        <Divider sx={{ mb: 3 }} />

        {formSchema.json.pages[0]?.elements.map((element) => (
          <Box key={element.id} sx={{ mb: 2 }}>
            {renderElement(element)}
          </Box>
        ))}

        {!isPreview && (
          <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
            >
              Submit Form
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
