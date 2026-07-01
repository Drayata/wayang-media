export default function sitemap() {
  return [
    {
      url: "https://wayangmedia.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    // In a real app, you would dynamically map over portfolio items, services, etc.
  ];
}
