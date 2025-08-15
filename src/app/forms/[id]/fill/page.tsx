'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { Box, Typography, Alert, Snackbar } from '@mui/material';
import FormRenderer from '@/components/FormRenderer';
import { FormSchema } from '@/lib/types';
import GlobalNavigation from '@/components/GlobalNavigation';

export default function FillFormPage() {
  const params = useParams();
  const formId = params.id as string;
  
  const [formSchema, setFormSchema] = React.useState<FormSchema | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [snackbar, setSnackbar] = React.useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  React.useEffect(() => {
    const loadForm = async () => {
      try {
        const response = await fetch(`/api/forms/${formId}`);
        if (response.ok) {
          const result = await response.json();
          setFormSchema(result.data);
        } else {
          setError('Form not found');
        }
      } catch (error) {
        console.error('Error loading form:', error);
        setError('Error loading form data');
      }
    };

    loadForm();
  }, [formId]);

  const handleSubmit = async (data: Record<string, unknown>) => {
    try {
      const response = await fetch(`/api/forms/${formId}/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to submit form');
      }

      setSnackbar({
        open: true,
        message: 'Form submitted successfully!',
        severity: 'success',
      });

      // Clear form data after successful submission
      setTimeout(() => {
        window.location.href = '/forms';
      }, 2000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSnackbar({
        open: true,
        message: error instanceof Error ? error.message : 'Error submitting form',
        severity: 'error',
      });
    }
  };

  if (error) {
    return (
      <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
        <Box sx={{ p: 3 }}>
          <Alert severity="error">{error}</Alert>
        </Box>
      </GlobalNavigation>
    );
  }

  if (!formSchema) {
    return (
      <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
        <Box sx={{ p: 3 }}>
          <Typography>Loading form...</Typography>
        </Box>
      </GlobalNavigation>
    );
  }

  return (
    <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
      <Box sx={{ minHeight: 'calc(100vh - 120px)', backgroundColor: 'background.default' }}>
        <FormRenderer formSchema={formSchema} onSubmit={handleSubmit} />
        
        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </GlobalNavigation>
  );
}
