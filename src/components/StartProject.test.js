import { fireEvent, render, screen } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import StartProject from './StartProject';
import { CONTACT_EMAIL } from '../constants/contactDetails';

jest.mock('@emailjs/browser', () => ({
  send: jest.fn()
}));

function completeInquiryForm() {
  fireEvent.click(screen.getByRole('button', { name: /Website/ }));
  fireEvent.change(
    screen.getByPlaceholderText(/Tell us about your project/),
    { target: { value: 'Build a company website' } }
  );
  fireEvent.click(screen.getByLabelText('Email'));
  fireEvent.change(
    screen.getByPlaceholderText(/Your WhatsApp number/),
    { target: { value: 'client@example.com' } }
  );
}

beforeEach(() => {
  jest.clearAllMocks();
});

test('sends a completed inquiry to the business inbox', async () => {
  emailjs.send.mockResolvedValue({ status: 200, text: 'OK' });
  render(<StartProject />);

  completeInquiryForm();
  fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/ }));

  expect(await screen.findByText(/Your project inquiry has been received/)).toBeInTheDocument();
  expect(emailjs.send).toHaveBeenCalledWith(
    expect.any(String),
    expect.any(String),
    expect.objectContaining({ to_email: CONTACT_EMAIL }),
    expect.any(String)
  );
});

test('offers prefilled contact links when email delivery fails', async () => {
  emailjs.send.mockRejectedValue(new Error('Email service unavailable'));
  render(<StartProject />);

  completeInquiryForm();
  fireEvent.click(screen.getByRole('button', { name: /Submit Project Inquiry/ }));

  expect(await screen.findByRole('alert')).toHaveTextContent(/has not been sent yet/);
  expect(screen.getByRole('link', { name: 'Send by WhatsApp' })).toHaveAttribute(
    'href',
    expect.stringContaining('https://wa.me/2348108491093?text=')
  );
  expect(screen.getByRole('link', { name: 'Send by email' })).toHaveAttribute(
    'href',
    expect.stringContaining(`mailto:${CONTACT_EMAIL}?`)
  );
  expect(screen.getByRole('link', { name: 'Call us' })).toHaveAttribute('href', 'tel:+2348108491093');
  expect(screen.getByRole('link', { name: 'Send by WhatsApp' }).href).toContain(
    encodeURIComponent('Build a company website')
  );
});
