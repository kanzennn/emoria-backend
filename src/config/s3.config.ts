import { registerAs } from '@nestjs/config';

export default registerAs('s3', () => ({
  endpoint: process.env.S3_ENDPOINT!,
  region: process.env.S3_REGION ?? 'ap-southeast-1',
  bucket: process.env.S3_BUCKET!,

  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID!,
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
  },

  forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',

  publicBaseUrl: process.env.S3_PUBLIC_BASE_URL,
}));
