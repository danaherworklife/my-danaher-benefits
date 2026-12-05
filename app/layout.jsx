import "../styles.css";

export const metadata = {
  metadataBase: new URL("https://www.my-danaher-benefits.com"), // MUST be your live domain
  title: "Danaher Alight Worklife: Benefits, 401(k) & Pay Login",
  description: "Danaher Alight Worklife sign in — manage Danaher Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",
  
  openGraph: {
    title: "Danaher Alight Worklife: Benefits, 401(k) & Pay Login",
    description: "Danaher Alight Worklife sign in — manage Danaher Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",
    url: "https://www.my-danaher-benefits.com",
    siteName: "Danaher Alight Worklife",
    images: [
      {
        url: "https://cache-upn.ap.alight.com/upoint/UPoint/cloudCMS/10050/master/Documents/UpointRedesign/LoginBGImages/Danaher_logon_1455x801_3.jpg",
        width: 1200,
        height: 630,
        alt: "Danaher Alight Worklife Login",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danaher Alight Worklife: Benefits, 401(k) & Pay Login",
    description: "Danaher Alight Worklife sign in — manage Danaher Retirement Savings 401(k) contributions, health coverage, spending accounts, pay statements, and open enrollment.",
    images: ["https://cache-upn.ap.alight.com/upoint/UPoint/cloudCMS/10050/master/Documents/UpointRedesign/LoginBGImages/Danaher_logon_1455x801_3.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://my-danaher-benefits.com/#organization",
        "name": "Danaher Corporation",
        "url": "https://my-danaher-benefits.com",
        "logo": "https://cache-upn.ap.alight.com/upoint/UPoint/cloudCMS/10050/master/UCEDocuments/branding/ADS/logo/Danaher_logo_750x188_rgb_300dpi.svg"
      },
      {
        "@type": "WebSite",
        "@id": "https://my-danaher-benefits.com/#website",
        "url": "https://my-danaher-benefits.com",
        "name": "Alight Worklife Danaher Login",
        "publisher": {
          "@id": "https://my-danaher-benefits.com/#organization"
        }
      },
      {
        "@type": "WebApplication",
        "name": "Alight Worklife for Danaher",
        "url": "https://my-danaher-benefits.com",
        "applicationCategory": "BusinessApplication",
        "operatingSystem": "All",
        "description": "Official employee benefits login portal for Danaher Corporation.",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        }
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" type="image/x-icon" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/favicon-16x16.png" />
        <link rel="manifest" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/site.webmanifest" />
        <link rel="mask-icon" href="https://cache-upn.ap.alight.com/upoint/UPoint/UPN-NG/18.323.15-hotfix/al-assets/images/favicons/safari-pinned-tab.svg" color="#5bbad5" />
      </head>
      <body>{children}</body>
    </html>
  );
}