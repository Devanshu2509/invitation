import api from '../services/api';

const MAX_DIMENSION = 1600;
const QUALITY = 0.82;

const canvasToBlob = (canvas: HTMLCanvasElement, type: string) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY));

/**
 * Shrinks a photo before upload: phone pictures are often 3–8 MB, which is slow to
 * upload and slow for every guest to load. 1600px wide is plenty for an invitation.
 */
export const compressImage = async (file: File): Promise<Blob> => {
  // createImageBitmap honours the photo's rotation (EXIF) so portraits stay upright
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => null);
  if (!bitmap) return file;

  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // WebP is smallest; older Safari can't encode it, so fall back to JPEG
  const webp = await canvasToBlob(canvas, 'image/webp');
  if (webp && webp.type === 'image/webp') return webp;
  return (await canvasToBlob(canvas, 'image/jpeg')) || file;
};

/** Compresses and uploads a photo, returning its public link. */
export const uploadImage = async (file: File, onProgress?: (percent: number) => void): Promise<string> => {
  if (!file.type.startsWith('image/')) throw new Error('Please choose a photo.');
  return uploadBlob(await compressImage(file), onProgress);
};

/** Uploads an image exactly as given (no resizing), returning its public link. */
export const uploadBlob = async (blob: Blob, onProgress?: (percent: number) => void): Promise<string> => {
  const extension = blob.type === 'image/webp' ? 'webp' : blob.type === 'image/png' ? 'png' : 'jpg';
  const form = new FormData();
  form.append('file', blob, `photo.${extension}`);

  const response = await api.post('/api/uploads/image', form, {
    // The API client defaults to JSON; this lets the browser send the file with its boundary
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (onProgress && event.total) onProgress(Math.round((event.loaded / event.total) * 100));
    },
  });
  return response.data.url as string;
};

/** A readable message for a failed upload. */
export const uploadErrorMessage = (err: any) =>
  err?.response?.data?.detail || err?.message || 'Upload failed. Please try again.';
