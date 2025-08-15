import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { FormResponse } from '@/lib/types';

const RESPONSES_DIR = path.join(process.cwd(), 'data', 'responses');

// Ensure the responses directory exists
async function ensureResponsesDir() {
  try {
    await fs.access(RESPONSES_DIR);
  } catch {
    await fs.mkdir(RESPONSES_DIR, { recursive: true });
  }
}

// GET - Get all responses for a specific form
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await ensureResponsesDir();
    
    const formId = params.id;
    const files = await fs.readdir(RESPONSES_DIR);
    const responses: FormResponse[] = [];
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const filePath = path.join(RESPONSES_DIR, file);
        const content = await fs.readFile(filePath, 'utf-8');
        const response: FormResponse = JSON.parse(content);
        
        // Only include responses for this specific form
        if (response.formId === formId) {
          responses.push(response);
        }
      }
    }
    
    // Sort by creation date (newest first)
    responses.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    return NextResponse.json({
      success: true,
      data: responses,
    });
  } catch (error) {
    console.error('Error reading responses:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to read responses' },
      { status: 500 }
    );
  }
}
