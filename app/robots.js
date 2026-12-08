export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/", // Block internal APIs, allow the login page
    },
    sitemap: "https://www.my-danaher-benefits.com/sitemap.xml",
  };
}