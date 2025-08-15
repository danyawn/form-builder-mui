import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { FormSchema } from '@/lib/types';

const FORMS_DIR = path.join(process.cwd(), 'data', 'forms');

// Ensure the forms directory exists
async function ensureFormsDir() {
  try {
    await fs.access(FORMS_DIR);
  } catch {
    await fs.mkdir(FORMS_DIR, { recursive: true });
  }
}

// GET - List all forms
export async function GET() {
  try {
    await ensureFormsDir();
    
    const files = await fs.readdir(FORMS_DIR);
    const forms: FormSchema[] = [];
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(FORMS_DIR, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const form = JSON.parse(content);
        forms.push(form);
      }
    }
    
    // Sort by creation date (newest first)
    forms.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return NextResponse.json({
      success: true,
      data: forms,
    });
  } catch (error) {
    console.error('Error reading forms:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to read forms' },
      { status: 500 }
    );
  }
}

// POST - Create a new form
export async function POST(request: NextRequest) {
  try {
    await ensureFormsDir();
    
    const body = await request.json();
    const formSchema: FormSchema = body;
    
    // Validate required fields
    if (!formSchema.id || !formSchema.title) {
      return NextResponse.json(
        { success: false, error: 'Form ID and title are required' },
        { status: 400 }
      );
    }
    
    // Save form to file
    const filePath = path.join(FORMS_DIR, `${formSchema.id}.json`);
    await fs.writeFile(filePath, JSON.stringify(formSchema, null, 2));
    
    return NextResponse.json({
      success: true,
      data: formSchema,
    });
  } catch (error) {
    console.error('Error saving form:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save form' },
      { status: 500 }
    );
  }
}
