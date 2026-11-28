# Payload 3.0 + Next.js App Router Boilerplate

A modern, high-performance web platform and headless CMS boilerplate. 

This platform uses the modern **Next.js App Router** fused seamlessly with **Payload CMS 3.x** as a unified full-stack application, ensuring high performance, edge caching, and a powerful editor experience.

## 🚀 Tech Stack

- **Framework:** Next.js 16.3.3 (App Router)
- **CMS:** Payload CMS 3.88.0 (running natively on Next.js)
- **Database:** MongoDB
- **Styling:** Tailwind CSS v4 + Framer Motion
- **Storage:** AWS S3 (for Media Master Files)
- **Email/Forms:** Resend

---

## 📁 Directory Structure

Because this project runs the Payload CMS natively *inside* the Next.js App Router, the frontend and backend codebase are unified. Here is where to find key components:

```text
src/
├── app/
│   ├── (frontend)/   # Next.js React frontend (Public Website Pages)
│   └── (payload)/    # Payload CMS backend (Admin Dashboard)
├── collections/      # Database Schema definitions (e.g., Media.ts, Users.ts)
├── components/       # Reusable Tailwind UI components (e.g., ContactMapSection.tsx)
├── globals/          # Global CMS configurations (e.g., SiteSettings.ts)
├── lib/              # Shared utilities, validation hooks, and policies
└── template/         # Page templates that bridge CMS data to React components
```

---

## 🔒 Architecture Highlights

### Template Registry Architecture
This boilerplate strictly separates the Backend Schema from the Frontend UI.
- **Backend (`collections/Pages.ts`)**: Pages are built using a strict Template schema, rather than arbitrary blocks.
- **Registry (`template/registry.ts`)**: Maps Payload schemas to their respective Typescript definitions.
- **Frontend (`template/componentsRegistry.ts`)**: Maps the template keys to their actual React UI components, preventing Next.js from mixing server-side UI assets with the Payload Node environment.

### Media Optimization & S3 Storage
This project abandons legacy backend image resizing in favor of **modern edge optimization**. 
- **Storage:** Payload strictly uploads the *Raw Master File* to AWS S3. 
- **Delivery:** Next.js fetches the master file and dynamically optimizes it (resizing, converting to WebP) on-the-fly based on the user's exact screen size.
- **Strict Validation:** Uploads are intercepted *before* streaming to S3 to prevent orphaned files and enforce strict size limits:
  - **Logos / Icons:** 300 KB max
  - **Gallery / General Images:** 1 MB max
  - **PDF Documents:** 2 MB max
  - **SVGs:** Strictly limited to `Admin` users to prevent XSS attacks.

### CMS Architecture
The CMS is strictly typed. Features like the Contact Map are modular, allowing admins to toggle sections, provide automatic address lookups, or override with precise Google Maps Embed URLs.

### Data Fetching
All Server Components fetch data natively using the **Payload Local API** (`payload.find()`), completely bypassing HTTP overhead and preventing unnecessary JSON serialization loops.

---

## ⚙️ Local Development Setup

To run this project locally, you will need Node.js (v20+ recommended), a MongoDB cluster (local or MongoDB Atlas), and an AWS S3 Bucket.

### 1. Environment Variables
Create a `.env` file in the root directory. You **must** configure the following variables for the application to boot successfully:

```env
# -----------------------------------------------------
# CORE SYSTEM
# -----------------------------------------------------
# Connection string to your MongoDB Database
DATABASE_URL=mongodb+srv://<user>:<password>@cluster...

# Secret key used by Payload to encrypt sessions and tokens (Make this a long random string)
PAYLOAD_SECRET=your_super_secret_string

# Base URL of your application (Required by Payload)
NEXT_PUBLIC_SERVER_URL=http://localhost:3000

# -----------------------------------------------------
# AWS S3 STORAGE (MEDIA)
# -----------------------------------------------------
# Configure these if you want to use S3 for media uploads
S3_BUCKET=your-bucket-name
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=your_aws_access_key
S3_SECRET_ACCESS_KEY=your_aws_secret_key

# -----------------------------------------------------
# EMAIL SYSTEM (RESEND)
# -----------------------------------------------------
RESEND_API_KEY=re_your_resend_api_key
CONTACT_FORM_RECIPIENT=admin@example.com
```

### 2. Install Dependencies
This project uses `npm` as its package manager.
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:3000` to view the frontend, and navigate to `/admin` to access the Payload CMS dashboard.

*(Note: GraphQL is intentionally disabled in this project to optimize performance. All data fetching is handled securely via Payload's Local API and REST endpoints).*

---

## ☁️ Deployment (AWS)

This application is designed to be hosted on AWS.

1. **Database:** Host MongoDB on MongoDB Atlas or an AWS EC2 instance.
2. **Storage:** Media is strictly handled by AWS S3. Ensure the bucket policy allows public reads for your assets if you are bypassing signed URLs.
3. **Application Hosting:** 
   - **Option A (Serverless):** Deploy to AWS Amplify or Vercel for native Next.js serverless functions and edge caching.
   - **Option B (Docker/ECS):** Build the Next.js standalone output and deploy to AWS Fargate/ECS.
4. **Cron Jobs:** To run automated tasks (like database cleanup), create a secure Next.js API route (`/api/cron/...`) verified by a secret token, and use **Amazon EventBridge** to trigger the endpoint on a schedule. Do not use local node-cron libraries, as they do not persist correctly in Next.js serverless/cloud environments.

---

## 🤝 Questions & Support
If you encounter any issues with the Next.js integration or Payload CMS features, refer to the [Payload 3.0 Documentation](https://payloadcms.com/docs).
