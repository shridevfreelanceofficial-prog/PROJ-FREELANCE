import { query } from '@/lib/db';

let initialized = false;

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

export async function ensureServiceSchema(): Promise<void> {
  if (initialized) return;

  await query(`
    CREATE TABLE IF NOT EXISTS service_categories (
      id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
      parent_id UUID REFERENCES service_categories(id) ON DELETE CASCADE,
      name VARCHAR(150) NOT NULL,
      slug VARCHAR(150) NOT NULL UNIQUE,
      description TEXT,
      sort_order INTEGER DEFAULT 0,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await query(`
    ALTER TABLE service_packages
    ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES service_categories(id) ON DELETE SET NULL
  `);

  await query(`
    ALTER TABLE service_packages
    ADD COLUMN IF NOT EXISTS thumbnail_url TEXT
  `);

  // Seed default categories if empty
  const existing = await query<{ count: string }>(`SELECT COUNT(*)::text AS count FROM service_categories`);
  const count = Number(existing[0]?.count || '0');

  if (count === 0) {
    const webCat = await query<{ id: string }>(
      `INSERT INTO service_categories (name, slug, description, sort_order, is_active)
       VALUES ($1, $2, $3, $4, true)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
       RETURNING id`,
      [
        'Website Development',
        'website-development',
        'High-performance, responsive websites engineered with clean UX and SEO-ready architecture.',
        1,
      ]
    );

    const appCat = await query<{ id: string }>(
      `INSERT INTO service_categories (name, slug, description, sort_order, is_active)
       VALUES ($1, $2, $3, $4, true)
       ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name
       RETURNING id`,
      [
        'App Development',
        'app-development',
        'Cross-platform and native mobile applications built for speed, scale, and reliability.',
        2,
      ]
    );

    await query(
      `INSERT INTO service_categories (name, slug, description, sort_order, is_active)
       VALUES ($1, $2, $3, $4, true)
       ON CONFLICT (slug) DO NOTHING`,
      [
        'Digital Marketing (Coming Soon)',
        'digital-marketing',
        'Strategic social media management, content creation, SEO growth, and lead generation.',
        3,
      ]
    );

    const webId = webCat[0]?.id;
    const appId = appCat[0]?.id;

    if (webId) {
      await query(
        `INSERT INTO service_categories (parent_id, name, slug, description, sort_order, is_active)
         VALUES ($1, $2, $3, $4, $5, true)
         ON CONFLICT (slug) DO NOTHING`,
        [
          webId,
          'E-commerce Solutions',
          'e-commerce-solutions',
          'Complete online stores with payment gateways, inventory management, and order tracking.',
          1,
        ]
      );

      await query(
        `INSERT INTO service_categories (parent_id, name, slug, description, sort_order, is_active)
         VALUES ($1, $2, $3, $4, $5, true)
         ON CONFLICT (slug) DO NOTHING`,
        [
          webId,
          'Custom Software Development',
          'custom-software-development',
          'Tailored ERP dashboards, CRM portals, booking systems, and cloud backends.',
          2,
        ]
      );

      // Link existing website packages
      await query(
        `UPDATE service_packages SET category_id = $1 WHERE category_id IS NULL AND service_type = 'website'`,
        [webId]
      );
    }

    if (appId) {
      // Link existing app packages
      await query(
        `UPDATE service_packages SET category_id = $1 WHERE category_id IS NULL AND service_type = 'app'`,
        [appId]
      );
    }
  }

  initialized = true;
}

export async function generateUniqueCategorySlug(name: string, excludeId?: string): Promise<string> {
  const base = slugify(name) || 'category';
  let candidate = base;
  let counter = 1;

  while (true) {
    const rows = excludeId
      ? await query<{ id: string }>(`SELECT id FROM service_categories WHERE slug = $1 AND id <> $2`, [candidate, excludeId])
      : await query<{ id: string }>(`SELECT id FROM service_categories WHERE slug = $1`, [candidate]);

    if (rows.length === 0) {
      return candidate;
    }
    counter += 1;
    candidate = `${base}-${counter}`;
  }
}
