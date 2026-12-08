import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  validateInquiryForm,
  buildWhatsAppUrl,
  shouldSkipPreloader,
} from './portfolioLogic';

test('filterProjects returns all items for All and filters exact category otherwise', () => {
  const sample = [
    { id: '1', category: 'Hospital Management' as const },
    { id: '2', category: 'Video Editing' as const },
    { id: '3', category: 'Website Development' as const },
    { id: '4', category: 'Video Editing' as const },
  ];

  assert.equal(filterProjects(sample, 'All').length, 4);
  assert.equal(filterProjects(sample, 'Hospital Management').length, 1);
  assert.equal(filterProjects(sample, 'Video Editing').length, 2);
  assert.equal(filterProjects(sample, 'Website Development').length, 1);
});

test('validateInquiryForm rejects missing or invalid required fields', () => {
  const result = validateInquiryForm({
    name: 'A',
    email: 'not-an-email',
    phone: '12',
    service: 'Hospital Management',
    budget: '',
    message: 'Hi',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.budget);
  assert.ok(result.errors.message);
});

test('validateInquiryForm accepts valid payload with optional empty phone', () => {
  const result = validateInquiryForm({
    name: 'Dr. Priya Mehta',
    email: 'priya@newmicare.in',
    phone: '',
    service: 'Video Editing',
    budget: '$500 – $1,500',
    message: 'Looking for 12 high-retention medical reels per month.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildWhatsAppUrl prepends 91 for 10-digit Indian phone and encodes brief', () => {
  const url = buildWhatsAppUrl('9773228839', {
    name: 'Rohan',
    service: 'Website',
    budget: '$1,500 – $3,500',
    message: 'Need a clinic landing site.',
  });

  assert.ok(url.startsWith('https://wa.me/919773228839?text='));
  assert.ok(url.includes(encodeURIComponent('Service: Website')));
});

test('shouldSkipPreloader honors autostart=1 and reduced motion', () => {
  assert.equal(shouldSkipPreloader('?autostart=1', false), true);
  assert.equal(shouldSkipPreloader('', true), true);
  assert.equal(shouldSkipPreloader('', false), false);
});
