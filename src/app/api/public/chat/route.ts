import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { ensureServiceSchema } from '@/lib/db/services';

interface ChatRequest {
  message?: string;
}

interface SuggestedAction {
  label: string;
  url: string;
  description: string;
}

interface PublicCatRow {
  id: string;
  parent_id: string | null;
  name: string;
  slug: string;
  description: string | null;
}

interface PublicPkgRow {
  id: string;
  category_id: string | null;
  name: string;
  slug: string;
  price: string;
  price_period: string;
  description: string;
  features: unknown;
}

function parseFeatures(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [raw];
    } catch {
      return [raw];
    }
  }
  return [];
}

const ADMIN_BLOCKED_TERMS = [
  'admin',
  'administrator',
  'password',
  'credential',
  'jwt',
  'secret',
  'token',
  'database',
  'postgres',
  'neon',
  'sql',
  'submission',
  'inquiries table',
  'member dashboard',
  'work timer',
  'payment record',
  'internal api',
  'env',
  '.env',
  'brevo',
];

const STATIC_PROJECTS = [
  {
    name: 'Devamrut',
    summary: 'Modern responsive business website for a jaggery products brand.',
    url: '/our-projects',
  },
  {
    name: 'Athecs Tuition',
    summary: 'Educational institute website with admissions, results, and branch details.',
    url: '/our-projects',
  },
  {
    name: 'Jain Trading',
    summary: 'Herbal trading & sourcing B2B profile website with export-quality branding.',
    url: '/our-projects',
  },
  {
    name: 'Sri Durgaparameshwari Tourist',
    summary: 'Premium tourist transport booking website with automated confirmations.',
    url: '/our-projects',
  },
  {
    name: 'Genius Educational Academy',
    summary: 'Full-stack academy platform showcasing activities, results, gallery, and testimonials.',
    url: '/our-projects',
  },
];

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => ({}))) as ChatRequest;
    const rawMsg = String(body?.message || '').trim();

    if (!rawMsg) {
      return NextResponse.json({
        reply: 'Please type a question! I can help you with our services, pricing packages, projects, careers, contact details, or certificate verification.',
        actions: [] as SuggestedAction[],
      });
    }

    const q = rawMsg.toLowerCase();

    // Strictly prevent any admin or internal data disclosure
    if (ADMIN_BLOCKED_TERMS.some((term) => q.includes(term))) {
      return NextResponse.json({
        reply:
          "I'm only able to assist with public information about ShriDev Freelance — such as our services, packages, portfolio projects, careers, contact details, and certificate verification.",
        actions: [
          {
            label: 'Open Services',
            url: '/offering',
            description: 'Explore our public services & packages',
          },
          {
            label: 'Open Contact Us',
            url: '/contact-us',
            description: 'Reach out to our team directly',
          },
        ] as SuggestedAction[],
      });
    }

    // Load live active categories & packages from DB (public-only)
    await ensureServiceSchema();
    const categories = await query<PublicCatRow>(
      `SELECT id, parent_id, name, slug, description
       FROM service_categories
       WHERE is_active = true
       ORDER BY sort_order ASC, created_at ASC`
    );
    const packages = await query<PublicPkgRow>(
      `SELECT id, category_id, name, slug, price, price_period, description, features
       FROM service_packages
       WHERE is_active = true
       ORDER BY sort_order ASC, created_at ASC`
    );

    const catById = new Map<string, PublicCatRow>();
    for (const c of categories) catById.set(c.id, c);

    // 1. Check for specific package match
    const matchedPkg = packages.find(
      (p) =>
        q.includes(p.name.toLowerCase()) ||
        (p.slug && q.includes(p.slug.toLowerCase()))
    );
    if (matchedPkg) {
      const cat = matchedPkg.category_id ? catById.get(matchedPkg.category_id) : null;
      const feats = parseFeatures(matchedPkg.features).slice(0, 4);
      const catLabel = cat ? cat.name : 'Our Services';
      const targetUrl = cat ? `/offering/${cat.slug}` : '/offering';

      return NextResponse.json({
        reply: `**${matchedPkg.name}** (${catLabel}) is priced at **₹${matchedPkg.price} ${matchedPkg.price_period || '/ project'}**.\n\n${matchedPkg.description}${
          feats.length > 0 ? `\n\nKey inclusions: ${feats.join(', ')}.` : ''
        }`,
        actions: [
          {
            label: `Open ${catLabel}`,
            url: targetUrl,
            description: `View all packages in ${catLabel}`,
          },
          {
            label: `Enquire for ${matchedPkg.name}`,
            url: `/service-enquiry?service=${encodeURIComponent(catLabel)}&plan=${encodeURIComponent(matchedPkg.name)}`,
            description: 'Submit an enquiry for this package',
          },
        ] as SuggestedAction[],
      });
    }

    // 2. Check for dynamic category or sub-category match
    const matchedCat = categories.find((c) => {
      const nameLower = c.name.toLowerCase();
      const words = nameLower.split(/[\s\-&/()]+/).filter((w) => w.length >= 3);
      return (
        q.includes(nameLower) ||
        q.includes(c.slug.toLowerCase()) ||
        words.some((w) => q.includes(w))
      );
    });

    if (matchedCat) {
      const catPackages = packages.filter((p) => p.category_id === matchedCat.id);
      const subCats = categories.filter((c) => c.parent_id === matchedCat.id);
      const subPackages = packages.filter((p) =>
        subCats.some((s) => s.id === p.category_id)
      );
      const allRelatedPkgs = [...catPackages, ...subPackages];

      let reply = `**${matchedCat.name}**${matchedCat.description ? ` — ${matchedCat.description}` : ''}`;
      if (allRelatedPkgs.length > 0) {
        const pkgLines = allRelatedPkgs
          .slice(0, 4)
          .map((p) => `• ${p.name}: ₹${p.price} ${p.price_period || '/ project'}`)
          .join('\n');
        reply += `\n\nAvailable packages:\n${pkgLines}`;
      } else if (subCats.length > 0) {
        reply += `\n\nSub-services include: ${subCats.map((s) => s.name).join(', ')}.`;
      } else {
        reply += `\n\nWe offer custom tailored solutions for ${matchedCat.name} based on your requirements.`;
      }

      return NextResponse.json({
        reply,
        actions: [
          {
            label: `Open ${matchedCat.name}`,
            url: `/offering/${matchedCat.slug}`,
            description: `Go to ${matchedCat.name} page`,
          },
          {
            label: 'Enquire Now',
            url: `/service-enquiry?service=${encodeURIComponent(matchedCat.name)}`,
            description: `Request a quote for ${matchedCat.name}`,
          },
        ] as SuggestedAction[],
      });
    }

    // 3. Certificate verification
    if (q.includes('certificate') || q.includes('verify') || q.includes('shr-')) {
      return NextResponse.json({
        reply:
          'You can verify any ShriDev Freelance project or internship certificate online using its unique certificate code (e.g. `SHR-XXXX-XXXX`). Click below to open the Certificate Verification page.',
        actions: [
          {
            label: 'Open Verify Certificate',
            url: '/certificate-verification',
            description: 'Verify your certificate authenticity',
          },
        ] as SuggestedAction[],
      });
    }

    // 4. Projects / Portfolio
    if (q.includes('project') || q.includes('portfolio') || q.includes('work') || q.includes('client')) {
      const names = STATIC_PROJECTS.map((p) => p.name).join(', ');
      return NextResponse.json({
        reply: `We have delivered websites, custom software, and full-stack platforms for clients including **${names}**. Click below to explore our project showcase.`,
        actions: [
          {
            label: 'Open Our Projects',
            url: '/our-projects',
            description: 'View our featured client projects',
          },
        ] as SuggestedAction[],
      });
    }

    // 5. Build with Us / Careers / Hiring / Internship
    if (
      q.includes('career') ||
      q.includes('job') ||
      q.includes('hire') ||
      q.includes('hiring') ||
      q.includes('build with us') ||
      q.includes('intern') ||
      q.includes('join') ||
      q.includes('role')
    ) {
      return NextResponse.json({
        reply:
          'We offer flexible part-time creative and growth roles (3–4 hours, 2–3 days a week) including **Content Creator**, **Video Editor**, **Field Content Creator / Videographer**, and **Sales & Business Development**. You can apply directly on our Build with Us page.',
        actions: [
          {
            label: 'Open Build with Us',
            url: '/build-with-us',
            description: 'Explore open roles and apply',
          },
        ] as SuggestedAction[],
      });
    }

    // 6. About Us / Founder
    if (q.includes('about') || q.includes('founder') || q.includes('who') || q.includes('shrikesh')) {
      return NextResponse.json({
        reply:
          'ShriDev Freelance is a digital engineering studio led by **Shrikesh Shetty**, specializing in high-performance websites, mobile apps, custom software, and AI automation workflows.',
        actions: [
          {
            label: 'Open About Us',
            url: '/about-us',
            description: 'Learn more about ShriDev Freelance',
          },
        ] as SuggestedAction[],
      });
    }

    // 7. Contact details
    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('call') ||
      q.includes('whatsapp') ||
      q.includes('reach') ||
      q.includes('enquiry') ||
      q.includes('quote')
    ) {
      return NextResponse.json({
        reply:
          'You can reach ShriDev Freelance anytime:\n• **Phone / WhatsApp:** +91 7045332855\n• **Email:** info@shridevfreelance.online or support@shridevfreelance.online\n\nOr send us a message directly using our Contact Us page.',
        actions: [
          {
            label: 'Open Contact Us',
            url: '/contact-us',
            description: 'Send us a contact enquiry',
          },
          {
            label: 'Open Service Enquiry',
            url: '/service-enquiry',
            description: 'Request a project quote',
          },
        ] as SuggestedAction[],
      });
    }

    // 8. General Services / Pricing overview (dynamic from DB)
    if (
      q.includes('service') ||
      q.includes('price') ||
      q.includes('pricing') ||
      q.includes('package') ||
      q.includes('cost') ||
      q.includes('plan') ||
      q.includes('offer')
    ) {
      const topCats = categories.filter((c) => !c.parent_id);
      const catList = topCats.map((c) => `• **${c.name}**`).join('\n');
      return NextResponse.json({
        reply: `Here are our active service categories:\n${catList || '• Website Development\n• App Development'}\n\nClick below to view all services and transparent pricing packages.`,
        actions: [
          {
            label: 'Open Our Services',
            url: '/offering',
            description: 'Browse all categories and packages',
          },
          ...topCats.slice(0, 2).map((c) => ({
            label: `Open ${c.name}`,
            url: `/offering/${c.slug}`,
            description: `View ${c.name} packages`,
          })),
        ] as SuggestedAction[],
      });
    }

    // 9. Greeting / Fallback
    if (q.match(/^(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/)) {
      return NextResponse.json({
        reply:
          "Hello! Welcome to **ShriDev Freelance**. I can help you explore our services & pricing, view our projects, verify a certificate, or connect with our team. What would you like to know?",
        actions: [
          {
            label: 'Open Our Services',
            url: '/offering',
            description: 'Explore packages & pricing',
          },
          {
            label: 'Open Contact Us',
            url: '/contact-us',
            description: 'Get in touch with us',
          },
        ] as SuggestedAction[],
      });
    }

    return NextResponse.json({
      reply:
        "I can help you with **Services & Packages**, **Our Projects**, **Build with Us**, **About Us**, **Certificate Verification**, or **Contact Details**. Try asking about website pricing, mobile apps, or type what page you'd like to open!",
      actions: [
        {
          label: 'Open Our Services',
          url: '/offering',
          description: 'View all services & packages',
        },
        {
          label: 'Open Our Projects',
          url: '/our-projects',
          description: 'See our portfolio',
        },
        {
          label: 'Open Contact Us',
          url: '/contact-us',
          description: 'Talk to our team',
        },
      ] as SuggestedAction[],
    });
  } catch (error) {
    console.error('Public chat error:', error);
    return NextResponse.json(
      {
        reply: 'Sorry, I had trouble answering that right now. You can reach us at info@shridevfreelance.online or +91 7045332855.',
        actions: [
          {
            label: 'Open Contact Us',
            url: '/contact-us',
            description: 'Send us a message',
          },
        ],
      },
      { status: 200 }
    );
  }
}
