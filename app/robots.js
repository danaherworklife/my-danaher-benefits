export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/", // Block internal APIs, allow the login page
    },
    sitemap: "https://my-danaher-benefits.com/sitemap.xml",
  };
}