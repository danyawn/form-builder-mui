import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { FormSchema } from '@/lib/types';

const FORMS_DIR = path.join(process.cwd(), 'data', 'forms');

// GET - Get a specific form by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const formId = params.id;
    const filePath = path.join(FORMS_DIR, `${formId}.json`);
    
    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const form: FormSchema = JSON.parse(content);
      
      return NextResponse.json({
        success: true,
        data: form,
      });
    } catch (_fileError) {
      return NextResponse.json(
        { success: false, error: 'Form not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error reading form:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to read form' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a form
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const formId = params.id;
    const filePath = path.join(FORMS_DIR, `${formId}.json`);
    
    try {
      await fs.unlink(filePath);
      
      return NextResponse.json({
        success: true,
        message: 'Form deleted successfully',
      });
    } catch (_fileError) {
      return NextResponse.json(
        { success: false, error: 'Form not found' },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error('Error deleting form:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to delete form' },
      { status: 500 }
    );
  }
}
