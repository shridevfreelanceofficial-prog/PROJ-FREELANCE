import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { uploadPublicFile } from '@/lib/blob';

const MAX_BYTES = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Image file is required.' }, { status: 400 });
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are allowed.' }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image must be 5MB or smaller.' }, { status: 400 });
    }

    const uploaded = await uploadPublicFile(file, 'service-packages');
    const proxyUrl = `/api/public/service-thumbnail?url=${encodeURIComponent(uploaded.url)}`;

    return NextResponse.json({ url: proxyUrl, rawUrl: uploaded.url });
  } catch (error) {
    console.error('Error uploading package thumbnail:', error);
    return NextResponse.json({ error: 'Failed to upload thumbnail' }, { status: 500 });
  }
}
