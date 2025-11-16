/**
 * AWS Services Barrel Export
 * 
 * This file exports all AWS-related functions for easy importing throughout the app.
 * 
 * Example usage:
 * import { signIn, uploadFile, createPaymentIntent } from '@/lib/aws';
 */

// Authentication (AWS Cognito)
export {
  signUp,
  signIn,
  signOut,
  refreshToken,
  requestPasswordReset,
  confirmPasswordReset,
  getCurrentSession,
} from "./auth";

// Database (AWS DynamoDB)
export {
  createCourse,
  updateCourse,
  getCourseById,
  listCourses,
  purchaseCourse,
  getUserPurchases,
} from "./db";

// Storage (AWS S3)
export {
  uploadFile,
  getPresignedUrl,
  deleteFile,
  getPresignedPostData,
  uploadThumbnail,
  uploadVideo,
  uploadCourseFile,
  validateFile,
} from "./storage";

// Payments (Stripe)
export {
  createPaymentIntent,
  confirmPayment,
  getCharge,
  listCharges,
  refundCharge,
  validateAmount,
} from "./payments";
