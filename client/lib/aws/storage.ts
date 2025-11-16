/**
 * AWS S3 File Storage Operations
 * 
 * This file contains placeholder functions for S3 operations.
 * To implement actual S3 uploads:
 * 
 * 1. Create S3 bucket in AWS Console
 * 2. Configure CORS and bucket policies
 * 3. Install AWS SDK: npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
 * 4. Replace these placeholders with actual S3 calls
 * 
 * Environment variables needed:
 * - NEXT_PUBLIC_AWS_REGION=us-east-1
 * - NEXT_PUBLIC_AWS_S3_BUCKET=your-bucket-name
 * - AWS_ACCESS_KEY_ID=your-access-key
 * - AWS_SECRET_ACCESS_KEY=your-secret-key
 */

interface UploadOptions {
  contentType: string;
  key: string;
  acl?: "public-read" | "private";
}

interface PresignedUrl {
  url: string;
  fields: Record<string, string>;
}

/**
 * TODO: Connect AWS S3 UploadFile endpoint
 * Replace this with actual S3 PutObject call
 * 
 * @param file - File to upload
 * @param options - Upload options
 * @returns Object key or URL
 */
export async function uploadFile(
  file: File,
  options: UploadOptions
): Promise<string> {
  console.log("TODO: Implement AWS S3 uploadFile", { file, options });
  
  // TODO: S3 upload logic here
  // const s3Client = new S3Client({
  //   region: process.env.NEXT_PUBLIC_AWS_REGION,
  // });
  // const command = new PutObjectCommand({
  //   Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET,
  //   Key: options.key,
  //   Body: file,
  //   ContentType: options.contentType,
  //   ACL: options.acl || "public-read",
  // });
  // const response = await s3Client.send(command);
  // return `https://${process.env.NEXT_PUBLIC_AWS_S3_BUCKET}.s3.amazonaws.com/${options.key}`;
  
  return "";
}

/**
 * TODO: Connect AWS S3 GetPresignedUrl endpoint
 * Replace this with actual S3 GetObject signed URL
 * 
 * @param key - S3 object key
 * @param expiresIn - Expiration time in seconds
 * @returns Presigned URL
 */
export async function getPresignedUrl(
  key: string,
  expiresIn: number = 3600
): Promise<string> {
  console.log("TODO: Implement AWS S3 getPresignedUrl", { key, expiresIn });
  
  // TODO: Get presigned URL logic here
  // const s3Client = new S3Client({
  //   region: process.env.NEXT_PUBLIC_AWS_REGION,
  // });
  // const command = new GetObjectCommand({
  //   Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET,
  //   Key: key,
  // });
  // const url = await getSignedUrl(s3Client, command, {
  //   expiresIn,
  // });
  // return url;
  
  return "";
}

/**
 * TODO: Connect AWS S3 DeleteFile endpoint
 * Replace this with actual S3 DeleteObject call
 * 
 * @param key - S3 object key
 */
export async function deleteFile(key: string): Promise<void> {
  console.log("TODO: Implement AWS S3 deleteFile", key);
  
  // TODO: Delete file logic here
  // const s3Client = new S3Client({
  //   region: process.env.NEXT_PUBLIC_AWS_REGION,
  // });
  // const command = new DeleteObjectCommand({
  //   Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET,
  //   Key: key,
  // });
  // await s3Client.send(command);
}

/**
 * TODO: Connect AWS S3 GetPresignedPostData endpoint
 * Replace this with actual S3 POST presigned request
 * For browser-based uploads
 * 
 * @param key - S3 object key
 * @param contentType - File MIME type
 * @returns Presigned POST data
 */
export async function getPresignedPostData(
  key: string,
  contentType: string
): Promise<PresignedUrl> {
  console.log("TODO: Implement AWS S3 getPresignedPostData", {
    key,
    contentType,
  });
  
  // TODO: Get presigned POST data logic here
  // const s3Client = new S3Client({
  //   region: process.env.NEXT_PUBLIC_AWS_REGION,
  // });
  // const params = {
  //   Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET,
  //   Key: key,
  //   ContentType: contentType,
  //   Expires: 3600,
  // };
  // const presignedUrl = await s3Client.createPresignedPost(params);
  // return presignedUrl;
  
  return {
    url: "",
    fields: {},
  };
}

/**
 * Upload thumbnail image
 * TODO: Replace with actual S3 upload
 */
export async function uploadThumbnail(file: File): Promise<string> {
  const key = `thumbnails/${Date.now()}-${file.name}`;
  return uploadFile(file, {
    key,
    contentType: file.type,
    acl: "public-read",
  });
}

/**
 * Upload course video
 * TODO: Replace with actual S3 upload
 */
export async function uploadVideo(file: File): Promise<string> {
  const key = `videos/${Date.now()}-${file.name}`;
  return uploadFile(file, {
    key,
    contentType: file.type,
    acl: "private",
  });
}

/**
 * Upload course materials (PDF, ZIP, etc)
 * TODO: Replace with actual S3 upload
 */
export async function uploadCourseFile(file: File): Promise<string> {
  const key = `course-files/${Date.now()}-${file.name}`;
  return uploadFile(file, {
    key,
    contentType: file.type,
    acl: "private",
  });
}

/**
 * Validate file before upload
 */
export function validateFile(
  file: File,
  allowedTypes: string[],
  maxSize: number = 100 * 1024 * 1024
): { valid: boolean; error?: string } {
  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File size exceeds ${maxSize / (1024 * 1024)}MB limit`,
    };
  }

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `File type not allowed. Allowed types: ${allowedTypes.join(", ")}`,
    };
  }

  return { valid: true };
}
