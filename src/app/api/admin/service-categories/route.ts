import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query } from '@/lib/db';
import { ensureServiceSchema, generateUniqueCategorySlug } from '@/lib/db/services';

export async function GET() {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const categories = await query(`
      SELECT *
      FROM service_categories
      ORDER BY parent_id NULLS FIRST, sort_order ASC, created_at ASC
    `);

    return NextResponse.json(
      { categories },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } }
    );
  } catch (error) {
    console.error('Error fetching admin service categories:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const body = await request.json();
    const {
      parent_id = null,
      name,
      description = '',
      sort_order = 0,
      is_active = true,
    } = body;

    if (!name || !String(name).trim()) {
      return NextResponse.json({ error: 'Category name is required.' }, { status: 400 });
    }

    const cleanName = String(name).trim();
    const slug = await generateUniqueCategorySlug(cleanName);

    const result = await query(
      `INSERT INTO service_categories (parent_id, name, slug, description, sort_order, is_active)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        parent_id || null,
        cleanName,
        slug,
        String(description || '').trim() || null,
        Number(sort_order) || 0,
        Boolean(is_active),
      ]
    );

    return NextResponse.json({ category: result[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating service category:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
