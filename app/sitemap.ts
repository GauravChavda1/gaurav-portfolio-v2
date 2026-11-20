import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://gauravchavda.in",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
