import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://gauravchavda.in",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://gauravchavda.in/paisaflow",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: "https://gauravchavda.in/privacy-policy",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    ...["digicash", "sunoosakhi", "hrms", "cricpg"].map((slug) => ({
      url: `https://gauravchavda.in/projects/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
