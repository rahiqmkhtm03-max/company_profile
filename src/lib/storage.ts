import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export interface SaveFileResult {
  path: string;
  filename: string;
  size: number;
  mimeType: string;
}

function validateImageSignature(buffer: Buffer, mimeType: string): boolean {
  if (buffer.length < 12) return false;
  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  return false;
}

/**
 * Menyimpan file gambar upload ke folder lokal `public/uploads/`.
 * Catatan: abstraksi ini memudahkan migrasi ke cloud storage (Vercel Blob / Cloudinary / S3)
 * pada Step 4 tanpa mengubah pemanggil di API route.
 */
export async function saveFile(file: File): Promise<SaveFileResult> {
  const ext = ALLOWED_MIME_TO_EXT[file.type];
  if (!ext) {
    throw new Error("Format file tidak didukung. Gunakan JPG, PNG, atau WEBP.");
  }

  if (file.size <= 0) {
    throw new Error("File kosong tidak dapat diunggah.");
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error("Ukuran file melebihi batas maksimal 2 MB.");
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  if (!validateImageSignature(buffer, file.type)) {
    throw new Error("Isi file tidak sesuai dengan format gambar yang dipilih.");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });
  const safeFilename = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const destination = path.join(UPLOAD_DIR, safeFilename);

  await writeFile(destination, buffer);

  return {
    path: `/uploads/${safeFilename}`,
    filename: safeFilename,
    size: file.size,
    mimeType: file.type,
  };
}

/**
 * Menghapus file lokal yang berada di dalam `public/uploads/`.
 * Mengabaikan path di luar `/uploads/` (misalnya gambar default `/images/...`).
 */
export async function deleteFile(publicPath: string): Promise<void> {
  if (!publicPath || !publicPath.startsWith("/uploads/")) {
    return;
  }

  const filename = path.basename(publicPath);
  if (!filename || filename === ".gitkeep") {
    return;
  }

  const target = path.join(UPLOAD_DIR, filename);
  if (!target.startsWith(UPLOAD_DIR)) {
    return;
  }

  try {
    await unlink(target);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      throw err;
    }
  }
}
