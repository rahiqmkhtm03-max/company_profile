"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Loader2, Pencil, Plus, Shield, Trash2 } from "lucide-react";

interface RoleItem {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  is_system: boolean;
  created_at: string;
}

const AVAILABLE_PERMISSIONS = [
  { key: "dashboard:read", label: "Akses Dashboard" },
  { key: "users:manage", label: "Kelola Pengguna" },
  { key: "roles:manage", label: "Kelola Role" },
  { key: "news:manage", label: "Kelola Berita" },
  { key: "profile:read", label: "Lihat Profil" },
];

export function RolesTab() {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [editingRole, setEditingRole] = useState<RoleItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [permissions, setPermissions] = useState<string[]>(["profile:read"]);
  const [confirmDelete, setConfirmDelete] = useState<RoleItem | null>(null);

  const loadRoles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/roles", { cache: "no-store" });
      const data = (await res.json()) as { roles?: RoleItem[]; error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal memuat role.");
        return;
      }
      setRoles(data.roles || []);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRoles();
  }, [loadRoles]);

  function openCreateForm() {
    setEditingRole(null);
    setName("");
    setDescription("");
    setPermissions(["profile:read"]);
    setShowForm(true);
    setError(null);
  }

  function openEditForm(role: RoleItem) {
    setEditingRole(role);
    setName(role.name);
    setDescription(role.description);
    setPermissions(role.permissions);
    setShowForm(true);
    setError(null);
  }

  function togglePermission(perm: string) {
    setPermissions((prev) =>
      prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const url = editingRole
        ? `/api/admin/roles/${editingRole.id}`
        : "/api/admin/roles";
      const method = editingRole ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, permissions }),
      });

      const data = (await res.json()) as { role?: RoleItem; error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal menyimpan role.");
        return;
      }

      if (data.role) {
        if (editingRole) {
          setRoles((prev) =>
            prev.map((r) => (r.id === editingRole.id ? data.role! : r))
          );
        } else {
          setRoles((prev) => [...prev, data.role!]);
        }
      }
      setShowForm(false);
    } catch {
      setError("Terjadi gangguan jaringan saat menyimpan role.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(role: RoleItem) {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/roles/${role.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal menghapus role.");
        return;
      }
      setRoles((prev) => prev.filter((r) => r.id !== role.id));
      setConfirmDelete(null);
    } catch {
      setError("Terjadi gangguan jaringan saat menghapus role.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-on-background">
            Manajemen Role &amp; Hak Akses
          </h2>
          <p className="text-sm text-on-surface-variant">
            Role bawaan sistem (<code>admin</code> &amp; <code>user</code>)
            dilindungi agar tidak terhapus.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded bg-primary-container px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Role Kustom</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-error/25 bg-error-container px-4 py-3 text-sm text-on-error-container"
        >
          {error}
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-primary-fixed-dim bg-surface-card p-6 shadow-sm"
        >
          <h3 className="font-display text-lg font-semibold text-on-background">
            {editingRole ? `Ubah Role: ${editingRole.name}` : "Role Baru"}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="roleName"
                className="block text-sm font-semibold text-on-surface"
              >
                Nama Role
              </label>
              <input
                id="roleName"
                type="text"
                required
                disabled={Boolean(editingRole?.is_system)}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="mis. editor"
                className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface disabled:bg-surface-subtle disabled:opacity-70"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="roleDesc"
                className="block text-sm font-semibold text-on-surface"
              >
                Deskripsi
              </label>
              <input
                id="roleDesc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi singkat peran ini"
                className="min-h-[42px] w-full rounded border border-border-hairline bg-surface-card px-3.5 py-2 text-sm text-on-surface"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-sm font-semibold text-on-surface">
              Permission
            </span>
            <div className="flex flex-wrap gap-3">
              {AVAILABLE_PERMISSIONS.map((perm) => (
                <label
                  key={perm.key}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border-hairline bg-surface-subtle px-3 py-2 text-xs font-semibold text-on-surface"
                >
                  <input
                    type="checkbox"
                    checked={permissions.includes(perm.key)}
                    onChange={() => togglePermission(perm.key)}
                    className="h-4 w-4 accent-primary"
                  />
                  <span>{perm.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="min-h-[40px] rounded border border-border-hairline px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex min-h-[40px] items-center gap-2 rounded bg-primary-container px-5 py-2 text-sm font-semibold text-on-primary hover:bg-primary disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>{saving ? "Menyimpan..." : "Simpan Role"}</span>
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-border-hairline bg-surface-card py-14 text-sm text-on-surface-variant">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Memuat daftar role...</span>
        </div>
      ) : roles.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface-card py-12 text-center text-sm text-on-surface-variant">
          Belum ada role tersedia.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {roles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border-hairline bg-surface-card p-5 shadow-sm"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
                    <h3 className="font-display text-lg font-bold text-on-background">
                      {role.name}
                    </h3>
                  </div>
                  <span
                    className={
                      role.is_system
                        ? "rounded-full bg-secondary-fixed px-2.5 py-0.5 text-xs font-semibold text-on-secondary-fixed"
                        : "rounded-full bg-surface-container px-2.5 py-0.5 text-xs font-semibold text-on-surface-variant"
                    }
                  >
                    {role.is_system ? "Sistem" : "Kustom"}
                  </span>
                </div>

                <p className="text-sm text-on-surface-variant">
                  {role.description || "Tidak ada deskripsi."}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {role.permissions.map((perm) => (
                    <span
                      key={perm}
                      className="rounded bg-surface-subtle px-2 py-0.5 text-xs font-medium text-on-surface-variant"
                    >
                      {perm}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-border-hairline pt-3">
                <button
                  type="button"
                  onClick={() => openEditForm(role)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-border-hairline px-3 py-1 text-xs font-semibold text-on-surface hover:bg-surface-container-low"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ubah</span>
                </button>
                <button
                  type="button"
                  disabled={role.is_system}
                  onClick={() => setConfirmDelete(role)}
                  title={
                    role.is_system
                      ? "Role sistem tidak dapat dihapus"
                      : "Hapus role"
                  }
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded border border-error/30 px-3 py-1 text-xs font-semibold text-error hover:bg-error-container disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-role-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/50 p-4"
        >
          <div className="w-full max-w-md space-y-4 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-xl">
            <h3
              id="confirm-delete-role-title"
              className="font-display text-lg font-bold text-on-background"
            >
              Hapus Role &ldquo;{confirmDelete.name}&rdquo;?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Pastikan tidak ada pengguna yang masih memakai role ini.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="min-h-[40px] rounded border border-border-hairline px-4 py-2 text-sm font-semibold text-on-surface hover:bg-surface-container-low"
              >
                Batal
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => handleDelete(confirmDelete)}
                className="min-h-[40px] rounded bg-error px-4 py-2 text-sm font-semibold text-on-error hover:opacity-90 disabled:opacity-60"
              >
                {saving ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
