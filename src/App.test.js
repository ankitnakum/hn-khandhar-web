import { render, screen } from '@testing-library/react';
import { validate } from './api';
import WhatsAppButton from './Common/WhatsAppButton';

const good = { name: 'A', phone: '+91 98765 43210', email: 'a@b.co', message: 'Hi' };

test('validates enquiry fields', () => {
  expect(validate(good)).toBe('');
  expect(validate({ ...good, name: '   ' })).toMatch(/name/i);
  expect(validate({ ...good, phone: '123' })).toMatch(/phone/i);
  expect(validate({ ...good, email: 'x' })).toMatch(/email/i);
  expect(validate({ ...good, message: '' })).toMatch(/message/i);
});

test('renders floating WhatsApp button with business chat link and tooltip', () => {
  render(<WhatsAppButton />);
  const link = screen.getByRole('link', { name: /chat with us on whatsapp/i });
  expect(link).toHaveAttribute(
    'href',
    'https://wa.me/919624454507?text=Hello%20H.N.%20Khandhar%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.'
  );
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  expect(screen.getByText('Chat with us on WhatsApp')).toBeInTheDocument();
});
