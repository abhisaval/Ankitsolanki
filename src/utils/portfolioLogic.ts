export type ServiceCategory =
  | 'All'
  | 'Hospital Management'
  | 'Video Editing'
  | 'Website Development';

export type InquiryService =
  | 'Hospital Management'
  | 'Video Editing'
  | 'Website'
  | 'Other';

export interface ProjectSummary {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  year: string;
  client: string;
  summary: string;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  phone?: string;
  service: InquiryService;
  budget: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormInput, string>>;
}

export function filterProjects<T extends { category: Exclude<ServiceCategory, 'All'> }>(
  projects: readonly T[],
  activeCategory: ServiceCategory
): T[] {
  if (activeCategory === 'All') {
    return [...projects];
  }
  return projects.filter((item) => item.category === activeCategory);
}

export function validateInquiryForm(input: InquiryFormInput): InquiryValidationResult {
  const errors: Partial<Record<keyof InquiryFormInput, string>> = {};

  const trimmedName = input.name.trim();
  if (trimmedName.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const trimmedEmail = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (input.phone && input.phone.trim().length > 0) {
    const digitsOnly = input.phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      errors.phone = 'Enter a valid phone or WhatsApp number (7–15 digits).';
    }
  }

  const validServices: InquiryService[] = [
    'Hospital Management',
    'Video Editing',
    'Website',
    'Other',
  ];
  if (!validServices.includes(input.service)) {
    errors.service = 'Please select a service.';
  }

  if (!input.budget || input.budget.trim().length === 0) {
    errors.budget = 'Please choose an estimated budget range.';
  }

  const trimmedMessage = input.message.trim();
  if (trimmedMessage.length < 10) {
    errors.message = 'Tell me a little about your project (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(
  phoneDigits: string,
  inquiry: Pick<InquiryFormInput, 'name' | 'service' | 'budget' | 'message'>
): string {
  const cleanPhone = phoneDigits.replace(/[^\d]/g, '');
  const fullNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const text = [
    `Hi Ankit! I'm ${inquiry.name.trim() || 'reaching out from your portfolio'}.`,
    `Service: ${inquiry.service}`,
    `Budget: ${inquiry.budget}`,
    `Project brief: ${inquiry.message.trim()}`,
  ].join('\n');

  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(text)}`;
}

export function shouldSkipPreloader(
  searchString: string,
  prefersReducedMotion: boolean
): boolean {
  if (prefersReducedMotion) return true;
  const params = new URLSearchParams(searchString);
  return params.get('autostart') === '1';
}
