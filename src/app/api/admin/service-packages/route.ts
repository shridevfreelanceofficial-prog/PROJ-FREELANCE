import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { query, queryOne } from '@/lib/db';
import { ensureServiceSchema } from '@/lib/db/services';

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

export async function GET() {
  try {
    const auth = await getCurrentUser();
    if (!auth || auth.userType !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await ensureServiceSchema();

    const packages = await query(`
      SELECT p.*, c.name AS category_name, c.slug AS category_slug, c.parent_id AS category_parent_id
      FROM service_packages p
      LEFT JOIN service_categories c ON p.category_id = c.id
      ORDER BY p.sort_order ASC, p.created_at ASC
    `);

    return NextResponse.json(
      { packages },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching admin service packages:', error);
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
    if (category_id) {
      const cat = await queryOne<{ slug: string }>('SELECT slug FROM service_categories WHERE id = $1', [category_id]);
      if (cat && !resolvedType) {
        resolvedType = cat.slug.slice(0, 50);
      }
    }
    if (!resolvedType) {
      resolvedType = 'website';
    }

    const slug = slugify(name);
    const featuresJson = JSON.stringify(Array.isArray(features) ? features : []);

    const result = await query(
      `INSERT INTO service_packages (
        category_id, service_type, name, slug, price, price_period, description,
        features, popular, popular_badge_text, icon_type, thumbnail_url, sort_order, is_active
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8::jsonb, $9, $10, $11, $12, $13, $14
      )
      RETURNING *`,
      [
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
      ]
    );

    return NextResponse.json({ package: result[0] }, { status: 201 });
  } catch (error) {
    console.error('Error creating service package:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
