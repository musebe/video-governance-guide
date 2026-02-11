# Automating Video Governance with Next.js 16 & Cloudinary

An **Agentic Video Pipeline** that eliminates manual moderation bottlenecks. This project uses **Next.js 16 Server Actions** and **Cloudinary AI** to automatically moderate, tag, and publish user-generated video content in real-time.

*(Replace with your actual screenshot)*

## Features

* **Agentic Workflow**: Videos are autonomously processed upon upload without human intervention.
* **AI Moderation**: Integration with **AWS Rekognition** to detect and flag unsafe content (nudity, violence, etc.).
* **Auto-Tagging**: Integration with **Microsoft Azure Video Indexer** to generate metadata and categorization tags.
* **"Trust, but Verify" UI**:
* **✅ Safe**: Content is displayed immediately.
* **⏳ Processing**: Users see a "Analyzing..." loader.
* **⚠️ Rejected**: Content is blocked with a "Shield" icon; video player is disabled.


* **Next.js 16 Architecture**:
* **Server Components**: Secure data fetching using `unstable_noStore` for real-time status updates.
* **Client Wrappers**: Isolated interactive players (`VideoPlayer.tsx`) to resolve Server Component conflicts.
* **Server Actions**: Secure, server-side signature generation for uploads.



## 🛠️ Tech Stack

* **Framework**: Next.js 16 (App Router, Turbopack)
* **Language**: TypeScript (Strict Mode)
* **Styling**: Tailwind CSS + Shadcn/ui
* **Media & AI**: Cloudinary (Upload Widget, Admin API)
* **AI Add-ons**: AWS Rekognition Video Moderation, Azure Video Indexer

## ⚙️ Prerequisites

1. **Node.js 18+** installed.
2. A **Cloudinary Account** (Free tier works).
3. **Cloudinary Add-ons Enabled** (via Dashboard > Add-ons):
* *Google AI Video Moderation* OR *AWS Rekognition Video Moderation*.
* *Microsoft Azure Video Indexer* (for tagging).



## 🔑 Environment Setup

Create a `.env.local` file in the root directory:

```bash
# Public: Accessible to the browser for the Upload Widget
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your_cloud_name"
NEXT_PUBLIC_CLOUDINARY_API_KEY="your_api_key"

# Private: Server-side only (Actions & Admin API)
CLOUDINARY_API_SECRET="your_api_secret"

# Configuration
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET="video-governance-preset"

```

## 📦 Installation & Run

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

```

Open [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) to see the pipeline in action.

## 🏗️ Architecture Overview

### 1. The Secure Uploader (`InteractivePipeline.tsx`)

A client-side component that handles the file selection and upload progress. It uses a **Signed Upload** pattern, requesting a secure signature from the server before transmission.

### 2. The Signature Bridge (`api/sign-cloudinary/route.ts`)

A Next.js API Route that acts as a secure bridge. It receives the upload parameters, sanitizes them, and generates a cryptographic signature using the `CLOUDINARY_API_SECRET`.

### 3. The Governance Dashboard (`VideoGallery.tsx`)

A **Server Component** that fetches the video library. It implements the **"Trust, but Verify"** pattern:

* It checks the `moderation_status` of each video.
* If `approved`, it renders the player.
* If `rejected`, it renders a fallback warning component.
* It displays AI-generated tags fetched from the Admin API.

### 4. The Client Wrapper (`VideoPlayer.tsx`)

Because the video player requires browser-specific APIs (`window`, `document`), it is wrapped in a `"use client"` component. This allows it to be embedded inside the Server-Side Dashboard without breaking the hydration boundary.

## 📂 Project Structure

```text
├── app
│   ├── _components
│   │   ├── InteractivePipeline.tsx  # Client Uploader
│   │   ├── VideoGallery.tsx         # Server Dashboard (Logic Core)
│   │   └── VideoPlayer.tsx          # Client Player Wrapper
│   ├── api
│   │   └── sign-cloudinary          # Signature Generation Endpoint
│   ├── video-pipeline
│   │   ├── actions.ts               # Server Actions (Revalidation)
│   │   └── data.ts                  # Admin API Fetching
│   └── page.tsx                     # Main Entry
├── lib
│   └── cloudinary.ts                # Singleton Configuration
└── ...

```

## 🐛 Troubleshooting

* **"Must supply api_key" Error**: Ensure `CLOUDINARY_API_KEY` is set in `.env.local` and you have restarted the server.
* **Videos stuck on "Pending"**: The Cloudinary Admin API has a slight delay. We use `unstable_noStore()` to bypass Next.js caching, but you may need to wait 30-60 seconds for AI processing to finish.
* **Black Screen on Play**: This usually happens if the HLS format isn't ready. The player is configured to fall back to standard MP4 if streaming isn't available yet.

## 📜 License

This project is open-source and available under the MIT License.