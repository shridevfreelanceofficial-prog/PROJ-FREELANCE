/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button, Card, CardBody, Input } from '@/components/ui';
import PackageIcon, { IconType } from '@/components/PackageIcon';

interface ServiceCategory {
  id: string;
  parent_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
  is_active: boolean;
}

interface ServicePackage {
  id: string;
  category_id: string | null;
  category_name?: string | null;
  category_slug?: string | null;
  service_type: string;
  name: string;
  slug: string;
  price: string;
  price_period: string;
  description: string;
  features: string[] | any;
  popular: boolean;
  popular_badge_text: string | null;
  icon_type: IconType;
  thumbnail_url?: string | null;
  sort_order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
}

const AVAILABLE_ICONS: { label: string; value: IconType }[] = [
  { label: 'Sparkles / Star', value: 'sparkles' },
  { label: 'Rocket / Lightning', value: 'rocket' },
  { label: 'Shopping Bag / E-Commerce', value: 'shopping-bag' },
  { label: 'Smartphone / Mobile', value: 'smartphone' },
  { label: 'Layers / Cross-Platform', value: 'layers' },
  { label: 'Shield / Enterprise', value: 'shield' },
];

export default function AdminServicePackagesPage() {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [packages, setPackages] = useState<ServicePackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  // Package Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [submitting, setSubmitting] = useState(false);

  // Package Form State
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [categoryId, setCategoryId] = useState<string>('');
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [pricePeriod, setPricePeriod] = useState('/ project');
  const [description, setDescription] = useState('');
  const [features, setFeatures] = useState<string[]>(['']);
  const [popular, setPopular] = useState(false);
  const [popularBadgeText, setPopularBadgeText] = useState('');
  const [iconType, setIconType] = useState<IconType>('sparkles');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [uploadingThumbnail, setUploadingThumbnail] = useState(false);
  const [sortOrder, setSortOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  // Category Modal State
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [catModalMode, setCatModalMode] = useState<'create' | 'edit'>('create');
  const [catSubmitting, setCatSubmitting] = useState(false);
  const [catCurrentId, setCatCurrentId] = useState<string | null>(null);
  const [catParentId, setCatParentId] = useState<string>('');
  const [catName, setCatName] = useState('');
  const [catDescription, setCatDescription] = useState('');
  const [catSortOrder, setCatSortOrder] = useState(1);
  const [catIsActive, setCatIsActive] = useState(true);

  // Deleting State
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deletingCatId, setDeletingCatId] = useState<string | null>(null);

  useEffect(() => {
    void fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      setError(null);
      const [catRes, pkgRes] = await Promise.all([
        fetch('/api/admin/service-categories', { cache: 'no-store' }),
        fetch('/api/admin/service-packages', { cache: 'no-store' }),
      ]);
      if (!catRes.ok) throw new Error('Failed to load service categories');
      if (!pkgRes.ok) throw new Error('Failed to load service packages');
      const [catData, pkgData] = await Promise.all([catRes.json(), pkgRes.json()]);
      setCategories(catData.categories || []);
      setPackages(pkgData.packages || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error fetching services data');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 4000);
  };

  const topCategories = useMemo(
    () => categories.filter((c) => !c.parent_id),
    [categories]
  );

  const subCategoriesByParent = useMemo(() => {
    const map = new Map<string, ServiceCategory[]>();
    for (const c of categories) {
      if (c.parent_id) {
        const list = map.get(c.parent_id) || [];
        list.push(c);
        map.set(c.parent_id, list);
      }
    }
    return map;
  }, [categories]);

  const categoryById = useMemo(() => {
    const map = new Map<string, ServiceCategory>();
    for (const c of categories) {
      map.set(c.id, c);
    }
    return map;
  }, [categories]);

  const getCategoryDisplayName = (catId: string | null) => {
    if (!catId) return 'Uncategorized';
    const cat = categoryById.get(catId);
    if (!cat) return 'Uncategorized';
    if (cat.parent_id) {
      const parent = categoryById.get(cat.parent_id);
      return parent ? `${parent.name} → ${cat.name}` : cat.name;
    }
    return cat.name;
  };

  // --- Category Modal Handlers ---
  const openCreateCategoryModal = (parentId = '') => {
    setCatModalMode('create');
    setCatCurrentId(null);
    setCatParentId(parentId);
    setCatName('');
    setCatDescription('');
    setCatSortOrder(
      parentId
        ? (subCategoriesByParent.get(parentId)?.length || 0) + 1
        : topCategories.length + 1
    );
    setCatIsActive(true);
    setIsCatModalOpen(true);
  };

  const openEditCategoryModal = (cat: ServiceCategory) => {
    setCatModalMode('edit');
    setCatCurrentId(cat.id);
    setCatParentId(cat.parent_id || '');
    setCatName(cat.name);
    setCatDescription(cat.description || '');
    setCatSortOrder(cat.sort_order || 0);
    setCatIsActive(cat.is_active);
    setIsCatModalOpen(true);
  };

  const handleCategorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCatSubmitting(true);
    setError(null);

    const payload = {
      parent_id: catParentId || null,
      name: catName.trim(),
      description: catDescription.trim(),
      sort_order: Number(catSortOrder) || 0,
      is_active: catIsActive,
    };

    try {
      const url =
        catModalMode === 'create'
          ? '/api/admin/service-categories'
          : `/api/admin/service-categories/${catCurrentId}`;
      const method = catModalMode === 'create' ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to save category');
      }
      showNotification(
        `${catParentId ? 'Sub-category' : 'Category'} "${catName}" ${
          catModalMode === 'create' ? 'created' : 'updated'
        } successfully!`
      );
      setIsCatModalOpen(false);
      await fetchAll();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error saving category');
    } finally {
      setCatSubmitting(false);
    }
  };

  const handleDeleteCategory = async (cat: ServiceCategory) => {
    const label = cat.parent_id ? 'sub-category' : 'category';
    if (
      !confirm(
        `Are you sure you want to delete the ${label} "${cat.name}"?${
          !cat.parent_id ? ' Any sub-categories inside it will also be deleted.' : ''
        }`
      )
    ) {
      return;
    }

    setDeletingCatId(cat.id);
    try {
      const res = await fetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to delete category');
      }
      if (activeCategoryFilter === cat.id) {
        setActiveCategoryFilter('all');
      }
      showNotification(`Deleted ${label} "${cat.name}".`);
      await fetchAll();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error deleting category');
    } finally {
      setDeletingCatId(null);
    }
  };

  // --- Package Modal Handlers ---
  const openCreateModal = (defaultCatId?: string) => {
    setModalMode('create');
    setCurrentId(null);
    const chosenCat =
      defaultCatId ||
      (activeCategoryFilter !== 'all' ? activeCategoryFilter : topCategories[0]?.id || '');
    setCategoryId(chosenCat);
    setName('');
    setPrice('');
    setPricePeriod('/ project');
    setDescription('');
    setFeatures(['']);
    setPopular(false);
    setPopularBadgeText('');
    setIconType('sparkles');
    setThumbnailUrl('');
    setSortOrder(packages.filter((p) => p.category_id === chosenCat).length + 1);
    setIsActive(true);
    setIsModalOpen(true);
  };

  const openEditModal = (pkg: ServicePackage) => {
    setModalMode('edit');
    setCurrentId(pkg.id);
    setCategoryId(pkg.category_id || topCategories[0]?.id || '');
    setName(pkg.name);
    setPrice(pkg.price);
    setPricePeriod(pkg.price_period || '/ project');
    setDescription(pkg.description);

    let feats: string[] = [];
    if (Array.isArray(pkg.features)) {
      feats = pkg.features;
    } else if (typeof pkg.features === 'string') {
      try {
        feats = JSON.parse(pkg.features);
      } catch {
        feats = [pkg.features];
      }
    }
    setFeatures(feats.length > 0 ? feats : ['']);
    setPopular(Boolean(pkg.popular));
    setPopularBadgeText(pkg.popular_badge_text || '');
    setIconType(pkg.icon_type || 'sparkles');
    setThumbnailUrl(pkg.thumbnail_url || '');
    setSortOrder(pkg.sort_order || 0);
    setIsActive(pkg.is_active);
    setIsModalOpen(true);
  };

  const handleAddFeature = () => {
    setFeatures([...features, '']);
  };

  const handleFeatureChange = (index: number, val: string) => {
    const updated = [...features];
    updated[index] = val;
    setFeatures(updated);
  };

  const handleRemoveFeature = (index: number) => {
    const updated = features.filter((_, i) => i !== index);
    setFeatures(updated.length > 0 ? updated : ['']);
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumbnail(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/service-packages/upload-thumbnail', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload thumbnail');
      }
      setThumbnailUrl(data.url || '');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Thumbnail upload failed');
    } finally {
      setUploadingThumbnail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const cleanFeatures = features.map((f) => f.trim()).filter(Boolean);
    const chosenCat = categoryById.get(categoryId);
    const derivedType =
      chosenCat?.slug === 'app-development'
        ? 'app'
        : chosenCat?.slug === 'website-development'
        ? 'website'
        : chosenCat?.slug || 'website';

    const payload = {
      category_id: categoryId || null,
      service_type: derivedType,
      name: name.trim(),
      price: price.trim(),
      price_period: pricePeriod.trim() || '/ project',
      description: description.trim(),
      features: cleanFeatures,
      popular,
      popular_badge_text: popular ? popularBadgeText.trim() || 'Most Popular' : null,
      icon_type: iconType,
      thumbnail_url: thumbnailUrl.trim() || null,
      sort_order: Number(sortOrder) || 0,
      is_active: isActive,
    };

    try {
      if (modalMode === 'create') {
        const res = await fetch('/api/admin/service-packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Failed to create service package');
        }
        showNotification(`Service package "${name}" created successfully!`);
      } else {
        const res = await fetch(`/api/admin/service-packages/${currentId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || 'Failed to update service package');
        }
        showNotification(`Service package "${name}" updated successfully! Changes are live on website.`);
      }

      setIsModalOpen(false);
      await fetchAll();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error saving service package');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, pkgName: string) => {
    if (!confirm(`Are you sure you want to delete the package "${pkgName}"?`)) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/service-packages/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to delete package');
      }
      showNotification(`Package "${pkgName}" deleted successfully.`);
      await fetchAll();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error deleting package');
    } finally {
      setDeletingId(null);
    }
  };

  const handleMoveCategory = async (
    list: ServiceCategory[],
    index: number,
    direction: -1 | 1
  ) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const reordered = [...list];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    const ids = reordered.map((c) => c.id);

    try {
      const res = await fetch('/api/admin/service-categories/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids }),
      });
      if (!res.ok) throw new Error('Failed to reorder categories');
      await fetchAll();
      showNotification('Display sequence updated!');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error reordering categories');
    }
  };

  const handleMovePackage = async (
    list: ServicePackage[],
    index: number,
    direction: -1 | 1
  ) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= list.length) return;
    const reordered = [...list];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    const ids = reordered.map((p) => p.id);

    try {
      const res = await fetch('/api/admin/service-packages/reorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids }),
      });
      if (!res.ok) throw new Error('Failed to reorder packages');
      await fetchAll();
      showNotification('Package sequence updated!');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error reordering packages');
    }
  };

  const handleToggleCategoryDraft = async (cat: ServiceCategory) => {
    const nextActive = !cat.is_active;
    try {
      const res = await fetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          parent_id: cat.parent_id,
          name: cat.name,
          description: cat.description || '',
          sort_order: cat.sort_order,
          is_active: nextActive,
        }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      await fetchAll();
      showNotification(
        `"${cat.name}" ${nextActive ? 'published to website' : 'moved to Draft'}.`
      );
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error updating category status');
    }
  };

  const handleTogglePackageDraft = async (pkg: ServicePackage) => {
    const nextActive = !pkg.is_active;
    const feats = Array.isArray(pkg.features)
      ? pkg.features
      : typeof pkg.features === 'string'
      ? (() => {
          try {
            return JSON.parse(pkg.features);
          } catch {
            return [pkg.features];
          }
        })()
      : [];

    try {
      const res = await fetch(`/api/admin/service-packages/${pkg.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category_id: pkg.category_id,
          service_type: pkg.service_type,
          name: pkg.name,
          price: pkg.price,
          price_period: pkg.price_period,
          description: pkg.description,
          features: feats,
          popular: pkg.popular,
          popular_badge_text: pkg.popular_badge_text,
          icon_type: pkg.icon_type,
          thumbnail_url: pkg.thumbnail_url || null,
          sort_order: pkg.sort_order,
          is_active: nextActive,
        }),
      });
      if (!res.ok) throw new Error('Failed to update status');
      await fetchAll();
      showNotification(
        `Package "${pkg.name}" ${nextActive ? 'published to website' : 'set as Draft'}.`
      );
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Error updating package status');
    }
  };

  const filteredPackages = packages.filter((pkg) => {
    if (activeCategoryFilter === 'all') return true;
    if (pkg.category_id === activeCategoryFilter) return true;
    const cat = pkg.category_id ? categoryById.get(pkg.category_id) : null;
    return cat?.parent_id === activeCategoryFilter;
  });

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F9FAFB]">
            Services, Categories &amp; Packages
          </h1>
          <p className="text-sm text-[#4B5563] dark:text-[#9CA3AF] mt-1">
            Manage service categories, sub-categories, and pricing packages. Updates immediately reflect in the public navbar and services pages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            onClick={() => openCreateCategoryModal('')}
            variant="outline"
            className="flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Category
          </Button>
          <Button
            onClick={() => openCreateModal()}
            className="bg-[#10B981] hover:bg-[#059669] text-white flex items-center gap-2 shadow-md shadow-[#10B981]/20"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Package
          </Button>
        </div>
      </div>

      {/* Notifications / Alerts */}
      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-sm font-semibold">{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-600 dark:text-emerald-400 hover:opacity-75">
            &times;
          </button>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-semibold">{error}</span>
          </div>
          <button onClick={() => setError(null)} className="text-red-600 hover:opacity-75">
            &times;
          </button>
        </div>
      )}

      {/* Categories & Sub-Categories Management */}
      <Card className="border border-gray-200 dark:border-gray-800">
        <CardBody className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Service Categories &amp; Sub-Categories
              </h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Categories appear in the public navbar dropdown; sub-categories appear on hover.
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => openCreateCategoryModal('')}
            >
              + New Category
            </Button>
          </div>

          {loading ? (
            <div className="h-24 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-xl" />
          ) : topCategories.length === 0 ? (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              No categories yet. Click &quot;Add Category&quot; to create one.
            </p>
          ) : (
            <div className="space-y-3">
              {topCategories.map((cat, catIdx) => {
                const subs = subCategoriesByParent.get(cat.id) || [];
                const directPkgCount = packages.filter((p) => p.category_id === cat.id).length;

                return (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/50 p-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
                            #{catIdx + 1}
                          </span>
                          <span className="font-bold text-gray-900 dark:text-white">
                            {cat.name}
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold">
                            {directPkgCount} pkg{directPkgCount === 1 ? '' : 's'}
                          </span>
                          {!cat.is_active && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-semibold">
                              Draft
                            </span>
                          )}
                        </div>
                        {cat.description && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {cat.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMoveCategory(topCategories, catIdx, -1)}
                          disabled={catIdx === 0}
                          className="text-xs px-2.5"
                          title="Move Up"
                        >
                          ↑
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleMoveCategory(topCategories, catIdx, 1)}
                          disabled={catIdx === topCategories.length - 1}
                          className="text-xs px-2.5"
                          title="Move Down"
                        >
                          ↓
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openCreateCategoryModal(cat.id)}
                          className="text-xs"
                        >
                          + Sub-Category
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openCreateModal(cat.id)}
                          className="text-xs text-[#10B981] border-[#10B981]/30"
                        >
                          + Package
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleCategoryDraft(cat)}
                          className={`text-xs ${
                            cat.is_active
                              ? 'text-amber-600 border-amber-200 hover:bg-amber-50 dark:border-amber-900/50'
                              : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-900/50'
                          }`}
                        >
                          {cat.is_active ? 'Set as Draft' : 'Publish'}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditCategoryModal(cat)}
                          className="text-xs"
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteCategory(cat)}
                          disabled={deletingCatId === cat.id}
                          className="text-xs text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/50"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>

                    {subs.length > 0 && (
                      <div className="mt-3 pl-4 border-l-2 border-[#10B981]/40 space-y-2">
                        {subs.map((sub, subIdx) => {
                          const subPkgCount = packages.filter((p) => p.category_id === sub.id).length;
                          return (
                            <div
                              key={sub.id}
                              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-white dark:bg-[#111827] border border-gray-200/80 dark:border-gray-800 px-3.5 py-2.5"
                            >
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                                    #{subIdx + 1}
                                  </span>
                                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                                    {sub.name}
                                  </span>
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 font-medium">
                                    {subPkgCount} pkg{subPkgCount === 1 ? '' : 's'}
                                  </span>
                                  {!sub.is_active && (
                                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 font-semibold">
                                      Draft
                                    </span>
                                  )}
                                </div>
                                {sub.description && (
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                    {sub.description}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleMoveCategory(subs, subIdx, -1)}
                                  disabled={subIdx === 0}
                                  className="text-xs px-2"
                                  title="Move Up"
                                >
                                  ↑
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleMoveCategory(subs, subIdx, 1)}
                                  disabled={subIdx === subs.length - 1}
                                  className="text-xs px-2"
                                  title="Move Down"
                                >
                                  ↓
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => openCreateModal(sub.id)}
                                  className="text-xs text-[#10B981] border-[#10B981]/30"
                                >
                                  + Package
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleToggleCategoryDraft(sub)}
                                  className={`text-xs ${
                                    sub.is_active
                                      ? 'text-amber-600 border-amber-200 hover:bg-amber-50 dark:border-amber-900/50'
                                      : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-900/50'
                                  }`}
                                >
                                  {sub.is_active ? 'Set as Draft' : 'Publish'}
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => openEditCategoryModal(sub)}
                                  className="text-xs"
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteCategory(sub)}
                                  disabled={deletingCatId === sub.id}
                                  className="text-xs text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/50"
                                >
                                  Delete
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardBody>
      </Card>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 flex-wrap border-b border-gray-200 dark:border-gray-800 pb-3">
        <button
          onClick={() => setActiveCategoryFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeCategoryFilter === 'all'
              ? 'bg-[#10B981] text-white shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          All Packages ({packages.length})
        </button>
        {categories.map((cat) => {
          const count = packages.filter((p) => {
            if (p.category_id === cat.id) return true;
            const c = p.category_id ? categoryById.get(p.category_id) : null;
            return c?.parent_id === cat.id;
          }).length;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeCategoryFilter === cat.id
                  ? 'bg-[#10B981] text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <span>{cat.parent_id ? `↳ ${cat.name}` : cat.name}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  activeCategoryFilter === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Package Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse bg-white dark:bg-[#111827] rounded-3xl p-6 border border-gray-200 dark:border-gray-800 h-96" />
          ))}
        </div>
      ) : filteredPackages.length === 0 ? (
        <Card className="text-center py-12">
          <CardBody>
            <p className="text-gray-500 dark:text-gray-400">No service packages found in this category.</p>
            <Button onClick={() => openCreateModal()} className="mt-4 bg-[#10B981] text-white">
              Create First Package
            </Button>
          </CardBody>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg, pkgIdx) => {
            const parsedFeatures: string[] = Array.isArray(pkg.features)
              ? pkg.features
              : typeof pkg.features === 'string'
              ? (() => {
                  try {
                    return JSON.parse(pkg.features);
                  } catch {
                    return [pkg.features];
                  }
                })()
              : [];

            return (
              <Card
                key={pkg.id}
                className={`relative flex flex-col justify-between transition-all hover:shadow-xl ${
                  pkg.popular ? 'border-2 border-[#10B981]' : 'border border-gray-200 dark:border-gray-800'
                } ${!pkg.is_active ? 'opacity-60 grayscale' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-[#10B981] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
                    {pkg.popular_badge_text || 'Most Popular'}
                  </div>
                )}

                <CardBody className="p-6 flex-1 flex flex-col">
                  {pkg.thumbnail_url && (
                    <div className="-mx-6 -mt-6 mb-4 overflow-hidden rounded-t-3xl border-b border-gray-100 dark:border-gray-800 h-40 bg-gray-100 dark:bg-gray-900">
                      <img
                        src={pkg.thumbnail_url}
                        alt={pkg.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      {!pkg.thumbnail_url && (
                        <div className="w-12 h-12 rounded-2xl bg-[#D1FAE5] dark:bg-[#0F766E]/30 flex items-center justify-center text-[#0F766E] dark:text-[#10B981]">
                          <PackageIcon type={pkg.icon_type || 'sparkles'} className="w-6 h-6" />
                        </div>
                      )}
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">
                          {getCategoryDisplayName(pkg.category_id)}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">
                          {pkg.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        ₹{pkg.price}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {pkg.price_period}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="border-t border-gray-100 dark:border-gray-800 pt-4 mb-6 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                      Features ({parsedFeatures.length})
                    </p>
                    <ul className="space-y-2">
                      {parsedFeatures.slice(0, 5).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300">
                          <svg className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feat}</span>
                        </li>
                      ))}
                      {parsedFeatures.length > 5 && (
                        <li className="text-xs text-gray-400 italic pl-6">
                          +{parsedFeatures.length - 5} more features...
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${pkg.is_active ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        {pkg.is_active ? 'Published' : 'Draft'} • Order #{pkg.sort_order}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleTogglePackageDraft(pkg)}
                        className={`text-xs ${
                          pkg.is_active
                            ? 'text-amber-600 border-amber-200 hover:bg-amber-50 dark:border-amber-900/50'
                            : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:border-emerald-900/50'
                        }`}
                      >
                        {pkg.is_active ? 'Set as Draft' : 'Publish'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleMovePackage(filteredPackages, pkgIdx, -1)}
                        disabled={pkgIdx === 0}
                        className="text-xs px-2"
                        title="Move Earlier"
                      >
                        ↑
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleMovePackage(filteredPackages, pkgIdx, 1)}
                        disabled={pkgIdx === filteredPackages.length - 1}
                        className="text-xs px-2"
                        title="Move Later"
                      >
                        ↓
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditModal(pkg)}
                        className="text-xs"
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(pkg.id, pkg.name)}
                        disabled={deletingId === pkg.id}
                        className="text-xs text-red-600 border-red-200 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                </CardBody>
              </Card>
            );
          })}
        </div>
      )}

      {/* Package Edit / Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-[#111827] rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-800 shadow-2xl p-6 sm:p-8 relative">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {modalMode === 'create' ? 'Create Service Package' : `Edit Package: ${name}`}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Changes save directly to database and appear immediately on website services pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              {/* Category / Sub-Category and Plan Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Category / Sub-Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#10B981] focus:outline-none"
                    required
                  >
                    <option value="">Select Category...</option>
                    {topCategories.map((cat) => {
                      const subs = subCategoriesByParent.get(cat.id) || [];
                      return [
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>,
                        ...subs.map((sub) => (
                          <option key={sub.id} value={sub.id}>
                            &nbsp;&nbsp;↳ {cat.name} / {sub.name}
                          </option>
                        )),
                      ];
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Plan Name *
                  </label>
                  <Input
                    placeholder="e.g. Starter, Professional, MVP Starter"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Price and Price Period */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Price (₹) *
                  </label>
                  <Input
                    placeholder="e.g. 15,000 or 60,000+"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Billing Period
                  </label>
                  <Input
                    placeholder="/ project"
                    value={pricePeriod}
                    onChange={(e) => setPricePeriod(e.target.value)}
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe who this package is ideal for..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#10B981] focus:outline-none"
                  required
                />
              </div>

              {/* Features List */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300">
                    Included Features *
                  </label>
                  <button
                    type="button"
                    onClick={handleAddFeature}
                    className="text-xs font-bold text-[#10B981] hover:underline flex items-center gap-1"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <Input
                        placeholder={`Feature #${idx + 1}`}
                        value={feat}
                        onChange={(e) => handleFeatureChange(idx, e.target.value)}
                        required={idx === 0}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFeature(idx)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                        title="Remove feature"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Thumbnail Image (Optional) */}
              <div className="pt-2 border-t border-gray-100 dark:border-gray-800">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Thumbnail Image (Optional — if empty, Card Icon is shown)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-xs font-semibold text-gray-700 dark:text-gray-200 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">
                    <span>{uploadingThumbnail ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbnailUpload}
                      disabled={uploadingThumbnail}
                      className="hidden"
                    />
                  </label>
                  <div className="flex-1 w-full">
                    <Input
                      placeholder="Or paste image URL..."
                      value={thumbnailUrl}
                      onChange={(e) => setThumbnailUrl(e.target.value)}
                    />
                  </div>
                  {thumbnailUrl && (
                    <button
                      type="button"
                      onClick={() => setThumbnailUrl('')}
                      className="text-xs font-semibold text-red-600 hover:underline shrink-0"
                    >
                      Remove
                    </button>
                  )}
                </div>
                {thumbnailUrl && (
                  <div className="mt-3 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 h-36 w-full max-w-xs bg-gray-100 dark:bg-gray-900">
                    <img
                      src={thumbnailUrl}
                      alt="Thumbnail preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Icon, Sort Order & Popularity */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100 dark:border-gray-800">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Card Icon
                  </label>
                  <select
                    value={iconType}
                    onChange={(e) => setIconType(e.target.value as IconType)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#10B981] focus:outline-none"
                  >
                    {AVAILABLE_ICONS.map((ic) => (
                      <option key={ic.value} value={ic.value}>
                        {ic.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Display Sort Order
                  </label>
                  <Input
                    type="number"
                    value={sortOrder}
                    onChange={(e) => setSortOrder(Number(e.target.value))}
                    min={0}
                  />
                </div>
              </div>

              {/* Toggles & Popular Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-2xl">
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={popular}
                      onChange={(e) => setPopular(e.target.checked)}
                      className="w-4 h-4 rounded text-[#10B981] focus:ring-[#10B981]"
                    />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Highlight as Popular Plan
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="w-4 h-4 rounded text-[#10B981] focus:ring-[#10B981]"
                    />
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                      Active (Visible on Website)
                    </span>
                  </label>
                </div>

                {popular && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                      Badge Text
                    </label>
                    <Input
                      placeholder="e.g. Most Popular, Best Value"
                      value={popularBadgeText}
                      onChange={(e) => setPopularBadgeText(e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#10B981] hover:bg-[#059669] text-white"
                >
                  {submitting
                    ? 'Saving...'
                    : modalMode === 'create'
                    ? 'Create Package'
                    : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category / Sub-Category Edit / Create Modal */}
      {isCatModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fadeIn">
          <div className="bg-white dark:bg-[#111827] rounded-3xl max-w-lg w-full border border-gray-200 dark:border-gray-800 shadow-2xl p-6 sm:p-8 relative">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {catModalMode === 'create'
                    ? catParentId
                      ? 'Add Sub-Category'
                      : 'Add Service Category'
                    : `Edit: ${catName}`}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Appears in the public navbar and dynamic services pages.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCatModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCategorySubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Parent Category (leave empty for top-level Category)
                </label>
                <select
                  value={catParentId}
                  onChange={(e) => setCatParentId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#10B981] focus:outline-none"
                >
                  <option value="">None (Top-Level Category)</option>
                  {topCategories
                    .filter((c) => c.id !== catCurrentId)
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Name *
                </label>
                <Input
                  placeholder="e.g. Website Development, E-commerce Solutions"
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={catDescription}
                  onChange={(e) => setCatDescription(e.target.value)}
                  placeholder="Short description shown on the category page..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-[#10B981] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 dark:text-gray-300 mb-1.5">
                    Sort Order
                  </label>
                  <Input
                    type="number"
                    value={catSortOrder}
                    onChange={(e) => setCatSortOrder(Number(e.target.value))}
                    min={0}
                  />
                </div>
                <label className="flex items-center gap-3 cursor-pointer pt-5">
                  <input
                    type="checkbox"
                    checked={catIsActive}
                    onChange={(e) => setCatIsActive(e.target.checked)}
                    className="w-4 h-4 rounded text-[#10B981] focus:ring-[#10B981]"
                  />
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    Active
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <Button type="button" variant="outline" onClick={() => setIsCatModalOpen(false)}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={catSubmitting}
                  className="bg-[#10B981] hover:bg-[#059669] text-white"
                >
                  {catSubmitting
                    ? 'Saving...'
                    : catModalMode === 'create'
                    ? 'Create'
                    : 'Save Changes'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
