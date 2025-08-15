'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Alert,
  Button,
} from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import Link from 'next/link';
import { FormSchema, FormResponse } from '@/lib/types';
import GlobalNavigation from '@/components/GlobalNavigation';

export default function ResultsPage() {
  const params = useParams();
  const formId = params.id as string;
  
  const [formSchema, setFormSchema] = React.useState<FormSchema | null>(null);
  const [responses, setResponses] = React.useState<FormResponse[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const loadData = async () => {
      try {
        // Load form schema
        const formResponse = await fetch(`/api/forms/${formId}`);
        if (formResponse.ok) {
          const formResult = await formResponse.json();
          setFormSchema(formResult.data);
        } else {
          setError('Form not found');
          return;
        }

        // Load responses
        const responsesResponse = await fetch(`/api/forms/${formId}/responses`);
        if (responsesResponse.ok) {
          const responsesResult = await responsesResponse.json();
          setResponses(responsesResult.data || []);
        }
      } catch (error) {
        console.error('Error loading data:', error);
        setError('Error loading data');
      }
    };

    loadData();
  }, [formId]);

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
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  return (
    <GlobalNavigation title="Form Builder" showBreadcrumbs={true}>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
          <Link href="/forms" passHref>
            <Button 
              startIcon={<ArrowBackIcon />} 
              sx={{ 
                mr: 2,
                textTransform: 'none',
                fontWeight: 500
              }}
            >
              Back to Forms
            </Button>
          </Link>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            Form Results
          </Typography>
        </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            {formSchema.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {formSchema.description}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip
              label={`${responses.length} response${responses.length !== 1 ? 's' : ''}`}
              color="primary"
            />
            <Chip
              label={`${formSchema.json.pages[0]?.elements.length || 0} elements`}
              variant="outlined"
            />
          </Box>
        </CardContent>
      </Card>

      {responses.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No responses yet
            </Typography>
            <Typography variant="body2" color="text.secondary">
              When users fill out this form, their responses will appear here.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Response ID</TableCell>
                <TableCell>Date</TableCell>
                {formSchema.json.pages[0]?.elements.map((element) => (
                  <TableCell key={element.id}>{element.title}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {responses.map((response) => (
                <TableRow key={response.id}>
                  <TableCell>
                    <Typography variant="body2" fontFamily="monospace">
                      {response.id.slice(0, 8)}...
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {new Date(response.createdAt).toLocaleString()}
                  </TableCell>
                  {formSchema.json.pages[0]?.elements.map((element) => (
                    <TableCell key={element.id}>
                      {(() => {
                        const value = response.data[element.name];
                        if (value === null || value === undefined || value === '') {
                          return <Typography color="text.secondary">-</Typography>;
                        }
                        if (typeof value === 'boolean') {
                          return <Chip label={value ? 'Yes' : 'No'} size="small" />;
                        }
                        if (typeof value === 'object') {
                          return <Typography variant="body2">[File/Object]</Typography>;
                        }
                        return <Typography variant="body2">{String(value)}</Typography>;
                      })()}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      </Box>
    </GlobalNavigation>
  );
}
