import { NextResponse } from 'next/server';
import { analyzeContent } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    const text = formData.get('text') as string | null;
    const role = formData.get('role') as string || 'unsure';
    const files = formData.getAll('images') as File[];
    
    // Filter out invalid files
    const imageFiles = files.filter(file => file.size > 0 && file.type.startsWith('image/'));

    if (!text && imageFiles.length === 0) {
      return NextResponse.json({ error: 'No text or images provided' }, { status: 400 });
    }

    const result = await analyzeContent(text, imageFiles, role);
    
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error.message || 'An error occurred during analysis.' }, 
      { status: 500 }
    );
  }
}
