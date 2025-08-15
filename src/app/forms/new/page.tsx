'use client';

import React from 'react';
import { FormBuilderProvider } from '@/lib/store';
import FormBuilderLayout from '@/components/FormBuilderLayout';

export default function NewFormPage() {
  return (
    <FormBuilderProvider>
      <FormBuilderLayout />
    </FormBuilderProvider>
  );
}
