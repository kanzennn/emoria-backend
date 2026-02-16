import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

const toInt = ({ value }: { value: unknown }) => {
  if (value === undefined || value === null || value === '') return value;
  const n = Number(value);
  return Number.isFinite(n) ? n : value;
};

const toBool = ({ value }: { value: unknown }) => {
  if (value === undefined || value === null || value === '') return value;
  if (typeof value === 'boolean') return value;
  if (typeof value !== 'string' && typeof value !== 'number') return value;
  const s = String(value).trim().toLowerCase();
  if (['true', '1', 'yes', 'y', 'on'].includes(s)) return true;
  if (['false', '0', 'no', 'n', 'off'].includes(s)) return false;
  return value; // biar validator yang nangkep invalid
};

export class EnvDto {
  // ===== APP =====
  @IsString()
  @IsNotEmpty()
  APP_NAME!: string;

  @Transform(toInt)
  @IsInt()
  @Min(1)
  @Max(65535)
  APP_PORT!: number;

  // ===== GOOGLE OAUTH =====
  @IsString()
  @IsNotEmpty()
  GOOGLE_CLIENT_ID!: string;

  @IsString()
  @IsNotEmpty()
  GOOGLE_CLIENT_SECRET!: string;

  // ===== JWT =====
  @IsString()
  @MinLength(10)
  @IsNotEmpty()
  JWT_SECRET!: string;

  @IsString()
  @IsNotEmpty()
  JWT_EXPIRES_IN!: string; // contoh: "1d", "15m"

  // ===== S3 =====
  @IsString()
  @IsNotEmpty()
  S3_ENDPOINT!: string; // bisa IsUrl kalau selalu URL

  @IsString()
  @IsOptional()
  S3_REGION?: string;

  @IsString()
  @IsNotEmpty()
  S3_BUCKET!: string;

  @IsString()
  @IsNotEmpty()
  S3_ACCESS_KEY_ID!: string;

  @IsString()
  @IsNotEmpty()
  S3_SECRET_ACCESS_KEY!: string;

  @Transform(toBool)
  @IsBoolean()
  @IsOptional()
  S3_FORCE_PATH_STYLE?: boolean;

  @IsString()
  @IsOptional()
  S3_PUBLIC_BASE_URL?: string; // bisa IsUrl kalau selalu URL

  // ===== MAILER =====
  @IsString()
  @IsNotEmpty()
  MAILER_HOST!: string;

  @Transform(toInt)
  @IsInt()
  @Min(1)
  @Max(65535)
  MAILER_PORT!: number;

  @Transform(toBool)
  @IsBoolean()
  MAILER_SECURE!: boolean;

  @IsString()
  @IsNotEmpty()
  MAILER_USER!: string;

  @IsString()
  @IsNotEmpty()
  MAILER_PASSWORD!: string;

  @Transform(toBool)
  @IsBoolean()
  @IsOptional()
  MAILER_TLS_REJECT_UNAUTHORIZED?: boolean;

  // ===== REDIS =====
  @IsString()
  @IsNotEmpty()
  REDIS_URL!: string;

  // ===== DATABASE =====
  @IsString()
  @IsNotEmpty()
  DATABASE_URL!: string;
}
