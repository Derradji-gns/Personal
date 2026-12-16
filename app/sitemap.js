export default function sitemap() {
  const baseUrl = 'https://derradjiamine.tech';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/define`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/certifications`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/documents`,
      lastModified: new Date(),
    },
  ];
}