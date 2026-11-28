import { put } from '@vercel/blob';
import { NextResponse } from 'next/server';
 
export async function POST(request: Request): Promise<NextResponse> {
  console.log(!!process.env.VERCEL_OIDC_TOKEN, !!process.env.BLOB_STORE_ID, !!process.env.BLOB_READ_WRITE_TOKEN);
  const { searchParams } = new URL(request.url);
  const filename = searchParams.get('filename');
  
  if (!filename || !request.body) {
    return NextResponse.json({ error: "Fichier manquant" }, { status: 400 });
  }
  const blob = await put(filename, request.body, {
    access: 'public',
    addRandomSuffix: true,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  });
 
  return NextResponse.json(blob);
}