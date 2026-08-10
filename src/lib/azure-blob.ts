import "server-only";
import { mkdir, writeFile } from "node:fs/promises";

import path from "node:path";
import { BlobServiceClient, type ContainerClient } from "@azure/storage-blob";
import slugify from "slugify";

let containerClient: ContainerClient | null = null;
/** Whether Azure Blob Storage is configured via env vars. */
function isAzureConfigured(): boolean {

  return Boolean(
    process.env.AZURE_STORAGE_CONNECTION_STRING &&
    
      process.env.AZURE_STORAGE_CONTAINER,
  );
  
}

function getContainer(): ContainerClient {
  if (containerClient) return containerClient;

  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
  const containerName = process.env.AZURE_STORAGE_CONTAINER;
  if (!connectionString || !containerName) {
    throw new Error(
      "Azure storage is not configured. Set AZURE_STORAGE_CONNECTION_STRING and AZURE_STORAGE_CONTAINER.",
    );
  }

  const service = BlobServiceClient.fromConnectionString(connectionString);
  containerClient = service.getContainerClient(containerName);
  return containerClient;
}

/** Build a unique, URL-safe blob name preserving the original extension. */
function buildBlobName(originalName: string): string {
  const dot = originalName.lastIndexOf(".");
  const ext = dot >= 0 ? originalName.slice(dot + 1).toLowerCase() : "bin";
  const base = dot >= 0 ? originalName.slice(0, dot) : originalName;
  const safeBase = slugify(base, { lower: true, strict: true }) || "file";
  const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
  return `uploads/${unique}-${safeBase}.${ext}`;
}

/**
 * Save a buffer under the local `public/` directory and return its public URL.
 * Fallback for local development when Azure isn't configured.
 */
async function uploadToLocal(
  buffer: Buffer,
  originalName: string,
): Promise<string> {
  const blobName = buildBlobName(originalName); // e.g. "uploads/123-foo.png"
  const destPath = path.join(process.cwd(), "public", blobName);
  await mkdir(path.dirname(destPath), { recursive: true });
  await writeFile(destPath, buffer);
  // Files in public/ are served from the site root.
  return `/${blobName}`;
}

/**
 * Upload a buffer and return its public URL.
 *
 * Uses Azure Blob Storage when AZURE_STORAGE_CONNECTION_STRING and
 * AZURE_STORAGE_CONTAINER are set (the container must allow anonymous "Blob"
 * read access). Otherwise falls back to saving under `public/uploads/` so the
 * CMS works in local development without Azure.
 */
export async function uploadBuffer(
  buffer: Buffer,
  originalName: string,
  contentType: string,
): Promise<string> {
  if (!isAzureConfigured()) {
    return uploadToLocal(buffer, originalName);
  }

  const container = getContainer();
  const blobName = buildBlobName(originalName);
  const blockBlob = container.getBlockBlobClient(blobName);
  await blockBlob.uploadData(buffer, {
    blobHTTPHeaders: { blobContentType: contentType },
  });
  return blockBlob.url;
}
