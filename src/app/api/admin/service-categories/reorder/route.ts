import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { ensureServiceSchema } from '@/lib/db/services';

export async function POST(request: Request) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const body = await request.json();
    const ids: string[] = Array.isArray(body?.ids) ? body.ids : [];
    if (ids.length === 0) {
      return NextResponse.json({ error: 'ids array is required.' }, { status: 400 });
    }

    for (let i = 0; i < ids.length; i++) {
      await query(
        `UPDATE service_categories SET sort_order = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2`,
        [i + 1, ids[i]]
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering service categories:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
