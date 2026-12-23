import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const pkg = await queryOne('SELECT * FROM service_packages WHERE id = $1', [id]);

    if (!pkg) {
      return NextResponse.json({ error: 'Service package not found' }, { status: 404 });
    }

    return NextResponse.json({ package: pkg });
  } catch (error) {
    console.error('Error fetching service package:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const existing = await queryOne('SELECT id FROM service_packages WHERE id = $1', [id]);
    if (!existing) {
      return NextResponse.json({ error: 'Service package not found' }, { status: 404 });
    }

    const body = await request.json();
    const {
      category_id = null,
      service_type,
      name,
      price,
      price_period = '/ project',
      description,
      features = [],
      popular = false,
      popular_badge_text = null,
      icon_type = 'sparkles',
      thumbnail_url = null,
      sort_order = 0,
      is_active = true,
    } = body;

    if (!name || !name.trim()) {
      return NextResponse.json({ error: 'Package name is required.' }, { status: 400 });
    }

    if (!price || !price.trim()) {
      return NextResponse.json({ error: 'Package price is required.' }, { status: 400 });
    }

    if (!description || !description.trim()) {
      return NextResponse.json({ error: 'Package description is required.' }, { status: 400 });
    }

    let resolvedType = String(service_type || '').trim();
    if (category_id && !resolvedType) {
      const cat = await queryOne<{ slug: string }>('SELECT slug FROM service_categories WHERE id = $1', [category_id]);
      if (cat) resolvedType = cat.slug.slice(0, 50);
    }
    if (!resolvedType) resolvedType = 'website';

    const slug = slugify(name);
    const featuresJson = JSON.stringify(Array.isArray(features) ? features : []);

    const result = await query(`
      UPDATE service_packages
      SET category_id = $1,
          service_type = $2,
          name = $3,
          slug = $4,
          price = $5,
          price_period = $6,
          description = $7,
          features = $8::jsonb,
          popular = $9,
          popular_badge_text = $10,
          icon_type = $11,
          thumbnail_url = $12,
          sort_order = $13,
          is_active = $14,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $15
      RETURNING *
    `, [
      category_id || null,
      resolvedType.slice(0, 50),
      name.trim(),
      slug,
      price.trim(),
      price_period || '/ project',
      description.trim(),
      featuresJson,
      Boolean(popular),
      popular_badge_text?.trim() || null,
      icon_type || 'sparkles',
      thumbnail_url?.trim() || null,
      Number(sort_order) || 0,
      Boolean(is_active),
      id,
    ]);

    return NextResponse.json({ package: result[0] });
  } catch (error) {
    console.error('Error updating service package:', error);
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

    const { id } = await params;
    const existing = await queryOne('SELECT id FROM service_packages WHERE id = $1', [id]);
    if (!existing) {
      return NextResponse.json({ error: 'Service package not found' }, { status: 404 });
    }

    await query('DELETE FROM service_packages WHERE id = $1', [id]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting service package:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
