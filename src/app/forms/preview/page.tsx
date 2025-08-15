'use client';

import React from 'react';
import { Box, Typography, Alert } from '@mui/material';
import FormRenderer from '@/components/FormRenderer';
import { FormSchema } from '@/lib/types';

export default function PreviewPage() {
  const [formSchema, setFormSchema] = React.useState<FormSchema | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const storedForm = sessionStorage.getItem('preview_form');
      if (storedForm) {
        const parsedForm = JSON.parse(storedForm);
        setFormSchema(parsedForm);
      } else {
        setError('No form data found for preview');
      }
    } catch (_err) {
      setError('Error loading form data');
    }
  }, []);

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!formSchema) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading form...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <FormRenderer formSchema={formSchema} isPreview={true} />
    </Box>
  );
}
