const PAGES = ["", "/about", "/services", "/why-gtm-sage", "/contact", "/privacy-policy"];

export default function sitemap() {
  return PAGES.map((path) => ({ url: `https://www.gtmsage.in${path}` }));
}
