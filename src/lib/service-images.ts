/** Hero image per service page — files in /public/images/services/ */
export const serviceImages: Record<string, string> = {
  pm: "/images/services/pm.jpg",
  construction: "/images/services/construction.jpg",
  crm: "/images/services/crm.jpg",
  forms: "/images/services/forms.jpg",
  email: "/images/services/email.jpg",
  chatbot: "/images/services/chatbot.jpg",
  voice: "/images/services/voice.jpg",
  browser: "/images/services/browser.jpg",
  "make-arch": "/images/services/make-arch.jpg",
  "n8n-arch": "/images/services/n8n-arch.jpg",
  "zapier-arch": "/images/services/zapier-arch.jpg",
};

export function getServiceImage(slug: string): string {
  return serviceImages[slug] ?? "/images/services/pm.jpg";
}
