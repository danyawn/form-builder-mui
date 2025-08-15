'use client';

import React from 'react';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Visibility as ViewIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import Link from 'next/link';
import { FormSchema } from '@/lib/types';
import GlobalNavigation from '@/components/GlobalNavigation';

export default function FormsPage() {
  const [forms, setForms] = React.useState<FormSchema[]>([]);

  React.useEffect(() => {
    // Load forms from API
    const loadForms = async () => {
      try {
        const response = await fetch('/api/forms');
        if (response.ok) {
          const result = await response.json();
          setForms(result.data || []);
        } else {
          console.error('Failed to load forms');
        }
      } catch (error) {
        console.error('Error loading forms:', error);
      }
    };

    loadForms();
  }, []);

  const handleDeleteForm = async (formId: string) => {
    if (confirm('Are you sure you want to delete this form?')) {
      try {
        const response = await fetch(`/api/forms/${formId}`, {
          method: 'DELETE',
        });

        if (response.ok) {
          setForms(forms.filter(form => form.id !== formId));
        } else {
          console.error('Failed to delete form');
        }
      } catch (error) {
        console.error('Error deleting form:', error);
      }
    }
  };

  return (
    <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Forms
          </Typography>
          <Link href="/forms/new" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              sx={{ 
                textTransform: 'none',
                fontWeight: 500,
                px: 3
              }}
            >
              Create New Form
            </Button>
          </Link>
        </Box>

      {forms.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No forms created yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Create your first form to get started
            </Typography>
            <Link href="/forms/new" style={{ textDecoration: 'none' }}>
              <Button variant="contained">
                Create Form
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {forms.map((form) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={form.id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {form.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {form.description}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                    <Chip
                      label={`${form.json.pages[0]?.elements.length || 0} elements`}
                      size="small"
                      variant="outlined"
                    />
                    <Chip
                      label={new Date(form.createdAt).toLocaleDateString()}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                </CardContent>
                <CardActions>
                  <Link href={`/forms/${form.id}/fill`} style={{ textDecoration: 'none' }}>
                    <Tooltip title="Fill Form">
                      <IconButton size="small">
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                  </Link>
                  <Link href={`/forms/${form.id}/results`} style={{ textDecoration: 'none' }}>
                    <Tooltip title="View Results">
                      <IconButton size="small">
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                  </Link>
                  <Tooltip title="Delete Form">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteForm(form.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
      </Box>
    </GlobalNavigation>
  );
}
