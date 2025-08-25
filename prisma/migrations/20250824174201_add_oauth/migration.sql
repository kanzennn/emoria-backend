-- AlterTable
ALTER TABLE "public"."users" ADD COLUMN     "avatar_uri" TEXT,
ADD COLUMN     "socialite_id" TEXT,
ADD COLUMN     "socialite_name" TEXT,
ALTER COLUMN "password" DROP NOT NULL;
