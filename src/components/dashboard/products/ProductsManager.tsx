'use client';

import { useMemo, useState } from 'react';
import type { Product } from '@/lib/types';
import { cn, formatPrice } from '@/lib/utils';
import { ErrorBanner, ToastPill } from '@/components/dashboard/Feedback';
import { StatusBadge } from '@/components/dashboard/ui';
import { dashboardInputClass } from '@/components/ui/FormControls';
import {
  CheckboxField,
  DeleteConfirmModal,
  EditorModal,
  FormField,
  ImagePickerField,
  ResourceRowActions,
  ResourceRowIdentity,
  ResourceTableShell,
} from '@/components/dashboard/shared/ResourcePrimitives';
import { ResourceToolbar } from '@/components/dashboard/shared/ResourceToolbar';
import { useResourceCollection } from '@/components/dashboard/shared/useResourceCollection';
import fetchRevalidate from '@/lib/auth/fetchRevalidate';

type ProductForm = Omit<Product, 'id' | 'slug' | 'createdAt'>;

function emptyProductForm(): ProductForm {
  return {
    name: '',
    category: 'Body',
    description: '',
    details: '',
    price: 0,
    compareAtPrice: undefined,
    stock: 0,
    image: '/images/product-oil.webp',
    featured: false,
    status: 'active',
  };
}

export default function ProductsManager() {
  const {
    items,
    loadError,
    isRefreshing,
    saving,
    error,
    setError,
    deleting,
    setDeleting,
    toast,
    refreshData,
    create,
    update,
    confirmDelete,
  } = useResourceCollection('products', 'prd', 'product', 'Products');

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState<Product | 'new' | null>(null);
  const [form, setForm] = useState<ProductForm>(emptyProductForm);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (items ?? []).filter((product) => {
      if (filter !== 'all' && product.category !== filter) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q)
      );
    });
  }, [items, query, filter]);

  function openNew() {
    setForm(emptyProductForm());
    setError('');
    setEditing('new');
  }

  function openEdit(product: Product) {
    setForm({
      name: product.name,
      category: product.category,
      description: product.description,
      details: product.details,
      price: product.price,
      compareAtPrice: product.compareAtPrice,
      stock: product.stock,
      image: product.image,
      featured: product.featured,
      status: product.status,
    });
    setError('');
    setEditing(product);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    const payload: ProductForm = {
      ...form,
      compareAtPrice:
        form.compareAtPrice && form.compareAtPrice > 0
          ? form.compareAtPrice
          : undefined,
    };
    const ok =
      editing === 'new'
        ? await create(payload)
        : await update((editing as Product).id, payload);
    if (ok) {
      await fetchRevalidate('products');
      setEditing(null);
    }
  }

  async function handleDelete() {
    await confirmDelete();
    await fetchRevalidate('products');
  }

  return (
    <div>
      <ResourceToolbar
        plural="Products"
        singular="product"
        query={query}
        onQueryChange={setQuery}
        filterLabel="All categories"
        filterOptions={['Body', 'Face', 'Sets']}
        filter={filter}
        onFilterChange={setFilter}
        isRefreshing={isRefreshing}
        onRefresh={refreshData}
        onNew={openNew}
      />

      {loadError && (
        <div className="mt-4">
          <ErrorBanner message={loadError} />
        </div>
      )}

      <ResourceTableShell
        columns={['Price', 'Stock']}
        loading={items === null}
        loadingLabel="Loading products…"
        empty={filtered.length === 0}
        hasFilters={Boolean(query || filter !== 'all')}
        singular="product"
        plural="Products"
        totalCount={(items ?? []).length}
        filteredCount={filtered.length}
        onNew={openNew}
      >
        {filtered.map((product) => (
          <li
            key={product.id}
            className="grid grid-cols-1 gap-4 px-4 py-4 transition hover:bg-cream/40 md:grid-cols-12 md:items-center md:px-5"
          >
            <ResourceRowIdentity
              title={product.name}
              subtitle={product.category}
              image={product.image}
            />

            <div className="col-span-2 flex items-center gap-2">
              <StatusBadge status={product.status} />
              {product.stock <= 10 && (
                <StatusBadge status={product.stock === 0 ? 'out' : 'low'} />
              )}
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Price
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="col-span-1 flex items-center gap-2 text-sm text-ink-soft md:block">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink-soft/60 md:hidden">
                Stock
              </span>
              <span className="text-[0.65rem] text-ink sm:text-xs">
                {product.stock}
              </span>
            </div>

            <ResourceRowActions
              publicHref={`/store/${product.slug}`}
              onEdit={() => openEdit(product)}
              onDelete={() => setDeleting(product)}
            />
          </li>
        ))}
      </ResourceTableShell>

      <ToastPill message={toast} />

      <EditorModal
        open={Boolean(editing)}
        isNew={editing === 'new'}
        title={editing === 'new' ? 'New product' : (editing?.name ?? '')}
        singular="product"
        saving={saving}
        error={error}
        onClose={() => setEditing(null)}
        onSubmit={save}
      >
        <FormField label="Product name" required full>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Botanical Body Oil"
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Category" required>
          <select
            required
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={dashboardInputClass}
          >
            {['Body', 'Face', 'Sets'].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Price (AUD)" required>
          <input
            type="number"
            required
            min={0}
            step={0.5}
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
            className={dashboardInputClass}
          />
        </FormField>

        <FormField
          label="Compare-at price"
          help="Optional. Shown struck through beside the price."
        >
          <input
            type="number"
            min={0}
            step={0.5}
            value={form.compareAtPrice ?? ''}
            onChange={(e) =>
              setForm({
                ...form,
                compareAtPrice:
                  e.target.value === '' ? undefined : Number(e.target.value),
              })
            }
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Stock on hand" required>
          <input
            type="number"
            required
            min={0}
            value={form.stock}
            onChange={(e) =>
              setForm({ ...form, stock: Number(e.target.value) })
            }
            className={dashboardInputClass}
          />
        </FormField>

        <FormField label="Short description" required full>
          <textarea
            required
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className={cn(dashboardInputClass, 'resize-y leading-relaxed')}
          />
        </FormField>

        <FormField label="Details & ingredients" full>
          <textarea
            rows={9}
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
            className={cn(dashboardInputClass, 'resize-y leading-relaxed')}
          />
        </FormField>

        <ImagePickerField
          value={form.image}
          onChange={(image) => setForm({ ...form, image })}
        />

        <CheckboxField
          label="Feature in the store and homepage"
          description="Yes, show this prominently"
          checked={form.featured}
          onChange={(featured) => setForm({ ...form, featured })}
        />

        <FormField label="Status" required>
          <select
            required
            value={form.status}
            onChange={(e) =>
              setForm({ ...form, status: e.target.value as Product['status'] })
            }
            className={dashboardInputClass}
          >
            <option value="active">active</option>
            <option value="draft">draft</option>
            <option value="archived">archived</option>
          </select>
        </FormField>
      </EditorModal>

      <DeleteConfirmModal
        open={Boolean(deleting)}
        singular="product"
        itemTitle={deleting?.name ?? ''}
        saving={saving}
        onClose={() => setDeleting(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
