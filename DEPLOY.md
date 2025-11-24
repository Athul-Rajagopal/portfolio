# Deployment Instructions

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

## Step 1: Push to GitHub

1.  Initialize git (if not already done):
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    ```
2.  Create a new repository on GitHub.
3.  Push your code:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git branch -M main
    git push -u origin main
    ```

## Step 2: Deploy on Vercel

1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  Import your GitHub repository.
4.  Vercel will automatically detect that it's a Next.js project.
5.  Click **"Deploy"**.

## Step 3: Custom Domain (Optional)

1.  Once deployed, go to the project **Settings** -> **Domains**.
2.  Add your custom domain (e.g., `athulrajagopalan.com`).
3.  Follow the DNS configuration instructions provided by Vercel.

## 🌍 SEO & Metadata

The project is already configured with SEO metadata in `app/layout.tsx`.
- **Title:** Dynamically generated from your name and role.
- **Description:** Uses your bio.
- **OpenGraph:** Ready for social sharing.

To update the favicon, replace `app/favicon.ico` with your own image.
