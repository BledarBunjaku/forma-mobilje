import type { MetadataRoute } from "next";

const baseUrl = "https://www.formamobilje.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${baseUrl}/sq`,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          sq: `${baseUrl}/sq`,
          en: `${baseUrl}/en`
        }
      }
    },
    {
      url: `${baseUrl}/en`,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          sq: `${baseUrl}/sq`,
          en: `${baseUrl}/en`
        }
      }
    }
  ];
}
