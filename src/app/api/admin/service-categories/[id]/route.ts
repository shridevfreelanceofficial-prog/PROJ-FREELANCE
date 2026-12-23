import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { ensureServiceSchema, generateUniqueCategorySlug } from '@/lib/db/services';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const { id } = await params;
    const existing = await queryOne('SELECT id FROM service_categories WHERE id = $1', [id]);
    if (!existing) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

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

    if (parent_id === id) {
      return NextResponse.json({ error: 'Category cannot be its own parent.' }, { status: 400 });
    }

    const cleanName = String(name).trim();
    const slug = await generateUniqueCategorySlug(cleanName, id);

    const result = await query(
      `UPDATE service_categories
       SET parent_id = $1,
           name = $2,
           slug = $3,
           description = $4,
           sort_order = $5,
           is_active = $6,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $7
       RETURNING *`,
      [
        parent_id || null,
        cleanName,
        slug,
        String(description || '').trim() || null,
        Number(sort_order) || 0,
        Boolean(is_active),
        id,
      ]
    );

    return NextResponse.json({ category: result[0] });
  } catch (error) {
    console.error('Error updating service category:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const { id } = await params;
    const deleted = await query(
      'DELETE FROM service_categories WHERE id = $1 RETURNING id',
      [id]
    );

    if (deleted.length === 0) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting service category:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
