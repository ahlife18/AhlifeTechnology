import { fireEvent, render, screen } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Footer from './Footer';
import { CONTACT_EMAIL } from '../constants/contactDetails';
import {
  EMAILJS_PUBLIC_KEY,
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID
} from '../constants/emailjsConfig';

jest.mock('@emailjs/browser', () => ({
  send: jest.fn()
}));

jest.mock('react-router-dom', () => {
  const React = require('react');
  return {
    Link: ({ to, children, ...props }) => React.createElement('a', { href: to, ...props }, children)
  };
});

jest.mock('framer-motion', () => {
  const React = require('react');
  const motionTag = (tag) => ({ children, initial, animate, transition, whileInView, viewport, ...props }) => (
    React.createElement(tag, props, children)
  );
  return {
    motion: {
      footer: motionTag('footer'),
      div: motionTag('div')
    }
  };
});

beforeEach(() => {
  jest.clearAllMocks();
});

test('sends the footer contact form to the business inbox', async () => {
  emailjs.send.mockResolvedValue({ status: 200, text: 'OK' });
  render(<Footer />);

  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex Customer' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'I would like to discuss a project.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

  expect(await screen.findByRole('status')).toHaveTextContent('Your message has been sent');
  expect(emailjs.send).toHaveBeenCalledWith(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    expect.objectContaining({
      to_email: CONTACT_EMAIL,
      subject: 'Website message from Alex Customer',
      message_html: expect.stringContaining('alex@example.com')
    }),
    EMAILJS_PUBLIC_KEY
  );
});

test('shows an error when EmailJS cannot deliver the footer message', async () => {
  emailjs.send.mockRejectedValue(new Error('Email service unavailable'));
  render(<Footer />);

  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Alex Customer' } });
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'alex@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Please contact me.' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));

  expect(await screen.findByRole('alert')).toHaveTextContent('Please email us directly');
});
