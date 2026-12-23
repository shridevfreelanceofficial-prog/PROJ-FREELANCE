import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { ensureServiceSchema } from '@/lib/db/services';

interface RawCategory {
  id: string;
  parent_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
}

interface RawPackage {
  id: string;
  category_id: string | null;
  service_type: string;
  name: string;
  slug: string;
  price: string;
  price_period: string;
  description: string;
  features: unknown;
  popular: boolean;
  popular_badge_text: string | null;
  icon_type: string;
  thumbnail_url: string | null;
  sort_order: number;
  is_active: boolean;
}

export async function GET() {
  try {
    await ensureServiceSchema();

    const categories = await query<RawCategory>(`
      SELECT id, parent_id, name, slug, description, sort_order, is_active
      FROM service_categories
      WHERE is_active = true
      ORDER BY sort_order ASC, created_at ASC
    `);

    const packages = await query<RawPackage>(`
      SELECT id, category_id, service_type, name, slug, price, price_period,
             description, features, popular, popular_badge_text, icon_type, thumbnail_url, sort_order, is_active
      FROM service_packages
      WHERE is_active = true
      ORDER BY sort_order ASC, created_at ASC
    `);

    const packagesByCat = new Map<string, RawPackage[]>();
    for (const pkg of packages) {
      if (pkg.category_id) {
        const list = packagesByCat.get(pkg.category_id) || [];
        list.push(pkg);
        packagesByCat.set(pkg.category_id, list);
      }
    }

    const subMap = new Map<string, (RawCategory & { packages: RawPackage[] })[]>();
    for (const cat of categories) {
      if (cat.parent_id) {
        const list = subMap.get(cat.parent_id) || [];
        list.push({
          ...cat,
          packages: packagesByCat.get(cat.id) || [],
        });
        subMap.set(cat.parent_id, list);
      }
    }

    const topCategories = categories
      .filter((c) => !c.parent_id)
      .map((c) => ({
        ...c,
        packages: packagesByCat.get(c.id) || [],
        subcategories: subMap.get(c.id) || [],
      }));

    return NextResponse.json(
      {
        categories: topCategories,
        flatCategories: categories,
        packages,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching public services:', error);
    return NextResponse.json({ error: 'Failed to load services' }, { status: 500 });
  }
}
