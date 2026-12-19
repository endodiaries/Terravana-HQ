/**
 * Photo addresses for images uploaded in the admin (phase 8). Returns null until
 * NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is set, so pages simply show no photo.
 */
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ?? "";

export function cloudinaryUrl(publicId: string | null | undefined, opts: { width: number; height?: number }): string | null {
  if (!CLOUD || !publicId) return null;
  const size = `w_${opts.width}${opts.height ? `,h_${opts.height},c_fill,g_auto` : ",c_limit"}`;
  return `https://res.cloudinary.com/${CLOUD}/image/upload/f_auto,q_auto,${size}/${publicId.split("/").map(encodeURIComponent).join("/")}`;
}
