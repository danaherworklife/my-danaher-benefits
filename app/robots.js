export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/", // Block internal APIs, allow the login page
    },
    sitemap: "https://your-actual-domain.com/sitemap.xml",
  };
}