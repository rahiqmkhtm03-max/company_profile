type AppsScriptTable = "Roles" | "Users" | "News" | "Orders";
type AppsScriptAction = "list" | "findOne" | "create" | "update" | "delete";

interface AppsScriptRequest {
  action: AppsScriptAction;
  table: AppsScriptTable;
  id?: string;
  query?: Record<string, unknown>;
  data?: Record<string, unknown>;
}

interface AppsScriptResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.APPS_SCRIPT_URL?.trim() && process.env.APPS_SCRIPT_SECRET?.trim()
  );
}

async function callAppsScript<T>(payload: AppsScriptRequest): Promise<T> {
  const url = process.env.APPS_SCRIPT_URL?.trim();
  const secret = process.env.APPS_SCRIPT_SECRET?.trim();

  if (!url || !secret) {
    throw new Error(
      "Database Google Spreadsheet belum dikonfigurasi. Isi APPS_SCRIPT_URL dan APPS_SCRIPT_SECRET di .env.local."
    );
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      secret,
      ...payload,
    }),
    cache: "no-store",
    redirect: "follow",
  });

  const text = await response.text();
  let parsed: AppsScriptResponse<T>;
  try {
    parsed = JSON.parse(text) as AppsScriptResponse<T>;
  } catch {
    throw new Error(
      `Respons Apps Script tidak valid (status ${response.status}). Pastikan Web App sudah di-deploy dengan akses 'Anyone'.`
    );
  }

  if (!response.ok || !parsed.ok) {
    throw new Error(parsed.error || "Permintaan ke database gagal diproses.");
  }

  return parsed.data as T;
}

export async function dbList<T>(
  table: AppsScriptTable,
  query?: Record<string, unknown>
): Promise<T[]> {
  return callAppsScript<T[]>({ action: "list", table, query });
}

export async function dbFindOne<T>(
  table: AppsScriptTable,
  query: Record<string, unknown>
): Promise<T | null> {
  return callAppsScript<T | null>({ action: "findOne", table, query });
}

export async function dbCreate<T>(
  table: AppsScriptTable,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({ action: "create", table, data });
}

export async function dbUpdate<T>(
  table: AppsScriptTable,
  id: string,
  data: Record<string, unknown>
): Promise<T> {
  return callAppsScript<T>({ action: "update", table, id, data });
}

export async function dbDelete(
  table: AppsScriptTable,
  id: string
): Promise<{ id: string; deleted: boolean }> {
  return callAppsScript<{ id: string; deleted: boolean }>({
    action: "delete",
    table,
    id,
  });
}
