'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Category } from '@/types';

export default function CategoriesManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setBusy(true);
    setError('');
    const res = await fetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    });
    if (res.ok) {
      setNewName('');
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to add category');
    }
    setBusy(false);
  };

  const startEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditName(cat.name);
  };

  const saveEdit = async (id: number) => {
    setBusy(true);
    setError('');
    const res = await fetch(`/api/admin/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editName }),
    });
    if (res.ok) {
      setEditingId(null);
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to rename category');
    }
    setBusy(false);
  };

  const deleteCategory = async (cat: Category) => {
    if (!window.confirm(`Delete category "${cat.name}"? Products keep their category name but it will no longer appear in the filter list.`)) return;
    setBusy(true);
    setError('');
    const res = await fetch(`/api/admin/categories/${cat.id}`, { method: 'DELETE' });
    if (res.ok) {
      router.refresh();
    } else {
      setError('Failed to delete category');
    }
    setBusy(false);
  };

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Categories</h1>
      </div>

      <form onSubmit={addCategory} className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
        <h2 className="text-sm font-semibold text-slate-800 mb-3">Add Category</h2>
        <div className="flex gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="New category name..."
            className="flex-1 px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
          />
          <button type="submit" disabled={busy} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Add
          </button>
        </div>
      </form>

      {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">{error}</p>}

      <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
        {categories.length === 0 && (
          <div className="p-8 text-center text-slate-500">No categories yet.</div>
        )}
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between px-5 py-3">
            {editingId === cat.id ? (
              <div className="flex items-center gap-2 flex-1">
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                  className="flex-1 px-3 py-1.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
                <button onClick={() => saveEdit(cat.id)} disabled={busy} className="text-sm font-medium text-emerald-600 hover:text-emerald-700 disabled:opacity-50">Save</button>
                <button onClick={() => setEditingId(null)} className="text-sm font-medium text-slate-500 hover:text-slate-700">Cancel</button>
              </div>
            ) : (
              <>
                <span className="text-sm font-medium text-slate-800">{cat.name}</span>
                <div className="flex items-center gap-3">
                  <button onClick={() => startEdit(cat)} className="text-sm text-emerald-600 hover:text-emerald-700 font-medium transition-colors">Rename</button>
                  <button onClick={() => deleteCategory(cat)} className="text-sm text-red-600 hover:text-red-700 font-medium transition-colors">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-500 mt-4">Products can also create categories automatically by typing a new category name in the product form.</p>
    </div>
  );
}
