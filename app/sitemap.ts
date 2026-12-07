import { MetadataRoute } from 'next'
 
import { CASE_STUDIES, SERVICES, INDUSTRIES } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elevate05.com';
  
  const staticRoutes = ['', '/work', '/services', '/about', '/pricing', '/why', '/contact', '/process', '/industries', '/insights'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const caseStudyRoutes = CASE_STUDIES.map((study) => ({
    url: `${baseUrl}/work/${study.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const industryRoutes = INDUSTRIES.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const locationCities = [
    'mumbai', 'pune', 'satara', 'kolhapur', 'nashik', 'nagpur',
    'thane', 'navi-mumbai', 'sangli', 'solapur', 'chhatrapati-sambhajinagar', 'maharashtra'
  ];

  const locationRoutes = locationCities.map((city) => ({
    url: `${baseUrl}/locations/${city}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...caseStudyRoutes, ...serviceRoutes, ...industryRoutes, ...locationRoutes];
}
