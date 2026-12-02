-- "Book a demo" leads from the marketing site. Platform-only table: rms_app gets no grant.
CREATE TYPE "DemoRequestStatus" AS ENUM ('NEW', 'CONTACTED', 'DEMO_DONE', 'CONVERTED', 'CLOSED');

CREATE TABLE "DemoRequest" (
    "id" TEXT NOT NULL,
    "restaurantName" TEXT NOT NULL,
    "outletType" TEXT NOT NULL,
    "tables" INTEGER,
    "outlets" INTEGER,
    "contactName" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT,
    "address" TEXT,
    "city" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "pincode" TEXT,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "preferredTime" TEXT,
    "message" TEXT,
    "status" "DemoRequestStatus" NOT NULL DEFAULT 'NEW',
    "notes" TEXT,
    "convertedHotelId" TEXT,
    "ip" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DemoRequest_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "DemoRequest_status_createdAt_idx" ON "DemoRequest"("status", "createdAt");

GRANT SELECT, INSERT, UPDATE, DELETE ON "DemoRequest" TO rms_platform;
ALTER TABLE "DemoRequest" ENABLE ROW LEVEL SECURITY;
CREATE POLICY platform_access ON "DemoRequest" AS PERMISSIVE FOR ALL TO rms_platform USING (true) WITH CHECK (true);
