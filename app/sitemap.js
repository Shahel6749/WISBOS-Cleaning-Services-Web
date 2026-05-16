const BASE = "http://localhost:3000";

export default function sitemap() {
  const lastModified = new Date();
  const routes = ["/", "/about", "/services", "/testimonials", "/faq", "/contact", "/book"];
  return routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
