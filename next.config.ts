import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  experimental: {
    optimizePackageImports: ["framer-motion", "lucide-react"],
    inlineCss: true,
  },
  // msedge-tts + ws need runtime loading (not Webpack bundling) so the native
  // WebSocket frame-mask helper resolves correctly on serverless.
  serverExternalPackages: ["nodemailer", "msedge-tts", "ws"],
  async redirects() {
    return [
      // Consolidated duplicate guides & root overlapping GHL page (301 to canonical hubs)
      { source: "/gohighlevel-crm-setup-automation", destination: "/solutions/gohighlevel-implementation", permanent: true },
      { source: "/insights/ai-voice-agent-pricing", destination: "/insights/ai-voice-receptionist-cost", permanent: true },
      { source: "/insights/n8n-vs-zapier", destination: "/insights/n8n-vs-zapier-vs-make", permanent: true },
      { source: "/insights/self-hosted-n8n-vs-zapier-for-scaling-businesses", destination: "/insights/n8n-vs-zapier-vs-make", permanent: true },
      { source: "/insights/gohighlevel-vs-hubspot-for-service-businesses", destination: "/insights/gohighlevel-vs-hubspot", permanent: true },
      // Consolidated secondary services
      { source: "/services/web-dev", destination: "/services/web-design-and-development", permanent: true },
      { source: "/services/nextjs-development", destination: "/services/web-design-and-development", permanent: true },
      { source: "/services/meta-ads-engineering", destination: "/services/meta-ads", permanent: true },
      // Old service pages → matching canonical Solution pages
      { source: "/services/ai-voice-receptionists", destination: "/solutions/ai-voice-agents", permanent: true },
      { source: "/services/conversational-ai", destination: "/solutions/ai-agents-chatbots", permanent: true },
      { source: "/services/revenue-operations", destination: "/solutions/hubspot-automation", permanent: true },
      // Legacy solution aliases → canonical pillar URLs
      { source: "/solutions/ai-voice-receptionists", destination: "/solutions/ai-voice-agents", permanent: true },
      { source: "/solutions/chatbots", destination: "/solutions/ai-agents-chatbots", permanent: true },
      { source: "/solutions/automated-lead-nurturing", destination: "/solutions/lead-generation", permanent: true },
      // Case-study and legacy aliases
      { source: "/riverstone-dental-group", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/riverstone-dental", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/harbor-plumbing", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/dental-clinic", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/plumbing-contractor", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/case-studies/riverstone-dental-group", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/case-studies/riverstone-dental", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/case-studies/harbor-plumbing", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/case-studies/atlas-consulting", destination: "/case-studies/advisory-practice", permanent: true },
      { source: "/insights/how-dental-clinic-increased-appointments-32-percent", destination: "/insights/how-dental-clinic-increased-appointments-ai-voice", permanent: true },
      { source: "/insights/how-plumbing-company-recovered-180k-ai-voice", destination: "/insights/plumbing-ai-voice-dispatch-case-study", permanent: true },
      { source: "/insights/how-we-built-self-hosted-30-second-speed-to-lead-pipeline-n8n-vapi", destination: "/insights/how-we-built-self-hosted-speed-to-lead-pipeline-n8n-vapi", permanent: true },
      { source: "/how-plumbing-company-recovered-180k-ai-voice", destination: "/insights/plumbing-ai-voice-dispatch-case-study", permanent: true },
      { source: "/how-we-built-self-hosted-30-second-speed-to-lead-pipeline-n8n-vapi", destination: "/insights/how-we-built-self-hosted-speed-to-lead-pipeline-n8n-vapi", permanent: true },
      // Blog aliases → Insights articles
      { source: "/blog", destination: "/insights", permanent: true },
      { source: "/blog/:slug*", destination: "/insights/:slug*", permanent: true },
      // Integration slug aliases
      { source: "/integrations/gohighlevel-ai-voice-agent", destination: "/integrations/gohighlevel", permanent: true },
      { source: "/integrations/n8n-workflows-for-business", destination: "/integrations/n8n", permanent: true },
      { source: "/integrations/hubspot-workflow-automation", destination: "/integrations/hubspot", permanent: true },
      // Services index → Solutions hub
      { source: "/services", destination: "/solutions", permanent: true },
      // Direct root service/solution redirects to canonical solutions hub
      { source: "/lead-generation", destination: "/solutions/lead-generation", permanent: true },
      { source: "/ai-agents-chatbots", destination: "/solutions/ai-agents-chatbots", permanent: true },
      { source: "/ai-voice-agents", destination: "/solutions/ai-voice-agents", permanent: true },
      { source: "/ai-voice-receptionists", destination: "/solutions/ai-voice-agents", permanent: true },
      { source: "/missed-call-text-back", destination: "/solutions/missed-call-text-back", permanent: true },
      { source: "/gohighlevel-implementation", destination: "/solutions/gohighlevel-implementation", permanent: true },
      { source: "/n8n-workflow-automation", destination: "/solutions/n8n-workflow-automation", permanent: true },
      { source: "/hubspot-automation", destination: "/solutions/hubspot-automation", permanent: true },
      { source: "/services/gohighlevel-setup", destination: "/solutions/gohighlevel-implementation", permanent: true },
      { source: "/services/gohighlevel-automation", destination: "/solutions/gohighlevel-implementation", permanent: true },
      { source: "/services/n8n-workflows", destination: "/solutions/n8n-workflow-automation", permanent: true },
      { source: "/services/missed-call-text-back", destination: "/solutions/missed-call-text-back", permanent: true },
      { source: "/services/lead-generation", destination: "/solutions/lead-generation", permanent: true },
      { source: "/services/ai-agents-chatbots", destination: "/solutions/ai-agents-chatbots", permanent: true },
      { source: "/services/crm-integration", destination: "/solutions/crm-integration", permanent: true },
      { source: "/services/automated-lead-nurturing", destination: "/solutions/lead-generation", permanent: true },
      // Specific historical case study redirects (resolves GSC 404 errors)
      { source: "/work/automation-field-service", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/case-studies/automation-field-service", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/work/automation-home-services", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/case-studies/automation-home-services", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/work/automation-healthcare-clinic", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/case-studies/automation-healthcare-clinic", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/work/riverstone-dental-group", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/work/riverstone-dental", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/work/harbor-plumbing", destination: "/case-studies/plumbing-contractor", permanent: true },
      { source: "/case-studies/riverstone-dental-group", destination: "/case-studies/dental-clinic", permanent: true },
      { source: "/work/automation-ecommerce-brand", destination: "/case-studies/advisory-practice", permanent: true },
      { source: "/case-studies/automation-ecommerce-brand", destination: "/case-studies/advisory-practice", permanent: true },
      { source: "/work/hitech-expertise", destination: "/development", permanent: true },
      { source: "/case-studies/hitech-expertise", destination: "/development", permanent: true },
      { source: "/work/njprotiling", destination: "/development", permanent: true },
      { source: "/case-studies/njprotiling", destination: "/development", permanent: true },
      // Legacy development projects mapped from work and case-studies to Development Hub
      { source: "/work/fintrend", destination: "/development", permanent: true },
      { source: "/case-studies/fintrend", destination: "/development", permanent: true },
      { source: "/work/fleetroute", destination: "/development", permanent: true },
      { source: "/case-studies/fleetroute", destination: "/development", permanent: true },
      { source: "/work/hostel360", destination: "/development", permanent: true },
      { source: "/case-studies/hostel360", destination: "/development", permanent: true },
      { source: "/work/insightboard", destination: "/development", permanent: true },
      { source: "/case-studies/insightboard", destination: "/development", permanent: true },
      { source: "/work/shopflow", destination: "/development", permanent: true },
      { source: "/case-studies/shopflow", destination: "/development", permanent: true },
      { source: "/work/bookeasy", destination: "/development", permanent: true },
      { source: "/case-studies/bookeasy", destination: "/development", permanent: true },
      { source: "/work/leadbridge", destination: "/development", permanent: true },
      { source: "/case-studies/leadbridge", destination: "/development", permanent: true },
      { source: "/work/medisync", destination: "/development", permanent: true },
      { source: "/case-studies/medisync", destination: "/development", permanent: true },
      { source: "/work/voxassist", destination: "/development", permanent: true },
      { source: "/case-studies/voxassist", destination: "/development", permanent: true },
      // Legacy Work index & details → Case Studies
      { source: "/work", destination: "/case-studies", permanent: true },
      { source: "/work/:slug", destination: "/case-studies/:slug", permanent: true },
      // Legacy development sample projects → Development Hub
      { source: "/development/fintrend", destination: "/development", permanent: true },
      { source: "/development/fleetroute", destination: "/development", permanent: true },
      { source: "/development/hostel360", destination: "/development", permanent: true },
      { source: "/development/insightboard", destination: "/development", permanent: true },
      { source: "/development/shopflow", destination: "/development", permanent: true },
      { source: "/development/bookeasy", destination: "/development", permanent: true },
      { source: "/development/leadbridge", destination: "/development", permanent: true },
      { source: "/development/medisync", destination: "/development", permanent: true },
      { source: "/development/voxassist", destination: "/development", permanent: true },
      // Locations promoted to top level
      { source: "/locations/usa", destination: "/usa", permanent: true },
      { source: "/locations/australia", destination: "/au", permanent: true },
      { source: "/locations", destination: "/", permanent: true },
      // Thin overlapping /industries/* sub-niches consolidated into primary vertical hubs (301)
      { source: "/industries/roofing-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/electricians", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/pest-control-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/landscaping-businesses", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/pool-service-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/moving-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/flooring-contractors", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/window-door-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/solar-installers", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/home-remodeling-companies", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/painting-contractors", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/cleaning-services", destination: "/industries/plumbers-hvac-trades", permanent: true },
      { source: "/industries/chiropractic-offices", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/plastic-surgery-centers", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/physical-therapy-clinics", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/urgent-care-clinics", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/optometry-offices", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/pharmacy-chains", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/orthodontic-offices", destination: "/industries/medical-dental-clinics", permanent: true },
      { source: "/industries/mortgage-brokers", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/insurance-agencies", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/tax-preparation-firms", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/title-companies", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/staffing-agencies", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/nail-salons", destination: "/industries/beauty-wellness", permanent: true },
      { source: "/industries/hair-salons", destination: "/industries/beauty-wellness", permanent: true },
      { source: "/industries/tattoo-studios", destination: "/industries/beauty-wellness", permanent: true },
      { source: "/industries/gyms-fitness-studios", destination: "/industries/beauty-wellness", permanent: true },
      { source: "/industries/spa-wellness-centers", destination: "/industries/beauty-wellness", permanent: true },
      { source: "/industries/restaurants", destination: "/industries/events-hospitality", permanent: true },
      { source: "/industries/wedding-planners", destination: "/industries/events-hospitality", permanent: true },
      { source: "/industries/photography-studios", destination: "/industries/events-hospitality", permanent: true },
      { source: "/industries/event-venues", destination: "/industries/events-hospitality", permanent: true },
      { source: "/industries/catering-companies", destination: "/industries/events-hospitality", permanent: true },
      { source: "/industries/auto-dealerships", destination: "/industries/automotive-workshops", permanent: true },
      { source: "/industries/car-rental-agencies", destination: "/industries/automotive-workshops", permanent: true },
      { source: "/industries/auto-body-shops", destination: "/industries/automotive-workshops", permanent: true },
      { source: "/industries/tutoring-centers", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/daycare-centers", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/senior-care-facilities", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/dog-grooming-boarding", destination: "/industries/professional-services", permanent: true },
      { source: "/industries/funeral-homes", destination: "/industries/professional-services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml",
          },
          {
            key: "Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=43200",
          },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=43200",
          },
        ],
      },
      {
        // Cache static assets for 1 year
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // CDN caching + security headers for all pages
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=3600, stale-while-revalidate=600",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=600",
          },
          {
            key: "Vercel-CDN-Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=600",
          },
          {
            key: "Vary",
            value: "Accept-Encoding",
          },
          // Security headers — improves SEO trust signals + security posture
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            // Allow the voice-agent page to request mic permission from this origin.
            // `self` permits use on the same origin only — third-party iframes still blocked.
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            // Report-only first: this never blocks anything, it only surfaces
            // violations in the browser console so the policy can be tuned
            // before switching the key to "Content-Security-Policy" to enforce.
            // 'unsafe-inline'/'unsafe-eval' are required while GTM and Next.js
            // hydration scripts run without per-request nonces. Watch the console
            // for blocked sources (e.g. Meta Pixel) and add them before enforcing.
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://assets.apollo.io",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "font-src 'self' data:",
              "connect-src 'self' data: blob: https: wss: https://*.apollo.io",
              "media-src 'self' blob: data:",
              "frame-src 'self' https://www.googletagmanager.com https://calendar.google.com https://calendar.app.google",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
      {
        // Cache static files (images, icons, fonts) aggressively for 1 year
        source: "/:path*.(svg|png|jpg|jpeg|webp|avif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache demo audio files aggressively for 1 year
        source: "/demos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache all audio files
        source: "/:path*.(mp3|wav|ogg|m4a)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache fonts aggressively
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Cache images
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
