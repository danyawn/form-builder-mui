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

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await ensureResponsesDir();
    
    const formId = params.id;
    const body = await request.json();
    
    const formResponse: FormResponse = {
      id: crypto.randomUUID(),
      formId: formId,
      data: body.data,
      createdAt: new Date().toISOString(),
    };

    // Save response to file
    const filePath = path.join(RESPONSES_DIR, `${formResponse.id}.json`);
    await fs.writeFile(filePath, JSON.stringify(formResponse, null, 2));
    
    return NextResponse.json({
      success: true,
      data: formResponse,
    });
  } catch (error) {
    console.error('Error saving form response:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit form' },
      { status: 500 }
    );
  }
}
