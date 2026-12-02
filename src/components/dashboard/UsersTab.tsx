"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, Search, Trash2, UserCheck, UserX } from "lucide-react";
import type { PublicUser } from "@/lib/types";

interface RoleOption {
  id: string;
  name: string;
}

export function UsersTab({ currentAdminId }: { currentAdminId: string }) {
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [roles, setRoles] = useState<RoleOption[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<PublicUser | null>(null);

  const loadData = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const [usersRes, rolesRes] = await Promise.all([
        fetch(`/api/admin/users?search=${encodeURIComponent(query)}`, {
          cache: "no-store",
        }),
        fetch("/api/admin/roles", { cache: "no-store" }),
      ]);

      const usersData = (await usersRes.json()) as {
        users?: PublicUser[];
        error?: string;
      };
      const rolesData = (await rolesRes.json()) as {
        roles?: RoleOption[];
        error?: string;
      };

      if (!usersRes.ok) {
        setError(usersData.error || "Gagal memuat pengguna.");
        return;
      }
      if (!rolesRes.ok) {
        setError(rolesData.error || "Gagal memuat role.");
        return;
      }

      setUsers(usersData.users || []);
      setRoles(rolesData.roles || []);
    } catch {
      setError("Gagal terhubung ke server saat memuat pengguna.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadData(search);
    }, 200);
    return () => clearTimeout(timer);
  }, [search, loadData]);

  async function handleUpdateUser(
    userId: string,
    payload: { role_id?: string; status?: "active" | "inactive" }
  ) {
    setBusyId(userId);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { user?: PublicUser; error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal memperbarui pengguna.");
        return;
      }
      if (data.user) {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? data.user! : u))
        );
      }
    } catch {
      setError("Terjadi gangguan jaringan saat memperbarui pengguna.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDeleteUser(user: PublicUser) {
    setBusyId(user.id);
    setError(null);
    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Gagal menghapus pengguna.");
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setConfirmDelete(null);
    } catch {
      setError("Terjadi gangguan jaringan saat menghapus pengguna.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-bold text-on-background">
            Manajemen Pengguna
          </h2>
          <p className="text-sm text-on-surface-variant">
            Kelola akun terdaftar, atur role, dan aktif/nonaktifkan akses.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-outline"
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Cari pengguna berdasarkan nama, email, atau role"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau email..."
            className="min-h-[42px] w-full rounded-lg border border-border-hairline bg-surface-card py-2 pr-3 pl-9 text-sm text-on-surface focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-error/25 bg-error-container px-4 py-3 text-sm text-on-error-container"
        >
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-xl border border-border-hairline bg-surface-card py-14 text-sm text-on-surface-variant">
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
          <span>Memuat daftar pengguna...</span>
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-border-hairline bg-surface-card py-12 text-center text-sm text-on-surface-variant">
          Tidak ada pengguna yang cocok dengan pencarian Anda.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-border-hairline bg-surface-card shadow-sm">
          <table className="min-w-full divide-y divide-border-hairline text-left text-sm">
            <thead className="bg-surface-subtle text-xs font-semibold tracking-wider text-on-surface-variant uppercase">
              <tr>
                <th className="px-4 py-3.5">Pengguna</th>
                <th className="px-4 py-3.5">Role</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {users.map((user) => {
                const isSelf = user.id === currentAdminId;
                const isBusy = busyId === user.id;
                return (
                  <tr key={user.id} className="hover:bg-surface-subtle/60">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-on-background">
                        {user.name}{" "}
                        {isSelf && (
                          <span className="ml-1 rounded bg-primary-fixed px-2 py-0.5 text-[11px] font-semibold text-on-primary-fixed">
                            Anda
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-on-surface-variant">
                        {user.email}
                      </div>
                    </td>

                    <td className="px-4 py-3.5">
                      <select
                        aria-label={`Ubah role untuk ${user.name}`}
                        disabled={isSelf || isBusy}
                        value={user.role_id}
                        onChange={(e) =>
                          handleUpdateUser(user.id, { role_id: e.target.value })
                        }
                        className="min-h-[38px] rounded border border-border-hairline bg-surface-card px-2.5 py-1 text-sm text-on-surface disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {roles.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-4 py-3.5">
                      <span
                        className={
                          user.status === "active"
                            ? "inline-flex items-center rounded-full bg-sky-tint/25 px-2.5 py-0.5 text-xs font-semibold text-on-secondary-fixed"
                            : "inline-flex items-center rounded-full bg-error-container px-2.5 py-0.5 text-xs font-semibold text-on-error-container"
                        }
                      >
                        {user.status === "active" ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>

                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          disabled={isSelf || isBusy}
                          onClick={() =>
                            handleUpdateUser(user.id, {
                              status:
                                user.status === "active"
                                  ? "inactive"
                                  : "active",
                            })
                          }
                          title={
                            isSelf
                              ? "Tidak dapat menonaktifkan akun sendiri"
                              : user.status === "active"
                                ? "Nonaktifkan pengguna"
                                : "Aktifkan pengguna"
                          }
                          className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded border border-border-hairline px-2.5 py-1 text-xs font-semibold text-on-surface hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          {user.status === "active" ? (
                            <>
                              <UserX className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Nonaktifkan</span>
                            </>
                          ) : (
                            <>
                              <UserCheck
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Aktifkan</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={isSelf || isBusy}
                          onClick={() => setConfirmDelete(user)}
                          aria-label={`Hapus ${user.name}`}
                          title={
                            isSelf
                              ? "Tidak dapat menghapus akun sendiri"
                              : "Hapus pengguna"
                          }
                          className="inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded border border-error/30 px-2.5 py-1 text-xs font-semibold text-error hover:bg-error-container disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-user-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/50 p-4"
        >
          <div className="w-full max-w-md space-y-4 rounded-xl border border-border-hairline bg-surface-card p-6 shadow-xl">
            <h3
              id="confirm-delete-user-title"
              className="font-display text-lg font-bold text-on-background"
            >
              Hapus Pengguna?
            </h3>
            <p className="text-sm text-on-surface-variant">
              Anda yakin ingin menghapus akun{" "}
              <strong>{confirmDelete.name}</strong> ({confirmDelete.email})?
              Tindakan ini tidak dapat dibatalkan.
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
                disabled={busyId === confirmDelete.id}
                onClick={() => handleDeleteUser(confirmDelete)}
                className="min-h-[40px] rounded bg-error px-4 py-2 text-sm font-semibold text-on-error hover:opacity-90 disabled:opacity-60"
              >
                {busyId === confirmDelete.id ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
