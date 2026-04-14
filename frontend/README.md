# Enterprise Digital Portal (Frontend)

A modern, high-performance, and enterprise-grade media portal built with **Next.js 15+** and **Strapi CMS**.

## 🚀 Key Features

- **Headless CMS Architecture**: 100% of the content is dynamic and managed via Strapi.
- **Enterprise Resilience**: Uses `fetchSafe` patterns to handle partial API failures without crashing the UI.
- **Dynamic Meta & Branding**: Site titles, footers, and page-specific headers are all manageable from the CMS.
- **High Performance**: Optimized Server Components and ISR (Incremental Static Regeneration) ready.
- **Zero-Bug Navigation**: Animation-free architecture for absolute stability across browser states.

## 🛠️ Technical Implementation

### Dynamic Content Model
- **Home Single Type**: Controls the landing page copy and featured section titles.
- **Global Single Type**: Manages site-wide branding (Site Name, Copyright).
- **Page Settings**: Individual single types for Audio, Video, and Book listing pages.

### Resiliency Patterns
The application utilizes a `fetchSafe` wrapper around `queryStrapi`. If a single API becomes forbidden or fails, the portal gracefully degrades by hiding that section or using default configuration instead of crashing.

## 📦 Deployment

1. **Environment Variables**:
   - `STRAPI_API_TOKEN`: Strapi API Token.
   - `NEXT_PUBLIC_STRAPI_URL`: Backend URL (e.g., `http://localhost:1337`).

2. **Permissions**: Ensure the 'Public' role in Strapi has `find` permissions for all endpoints.

3. **Build**:
   ```bash
   npm run build
   ```
