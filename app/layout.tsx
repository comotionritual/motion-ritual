export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  title: {
    default: "Motion Ritual | Cinematic Brand Films",
    template: "%s | Motion Ritual",
  },

  description: site.description,

    verification: {
  google: "mTN5OZNWsq8nDch9tUjfGZGSap_69pT8c8l_P2_fI6c",
},
  },

  openGraph: {
    title: "Motion Ritual",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: [
      {
        url: "/brand/motion-ritual-hero.png",
        width: 2048,
        height: 1024,
      },
    ],
    type: "website",
  },
};