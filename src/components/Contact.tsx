import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, Phone, Globe } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { mainResumePdfHref } from '../constants/resumeUrls';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_0m1sx4t';
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_i3y94q5';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '8XeqMzGkb4xXmNV1Q';

    const templateParams = {
      user_name: formData.name,
      from_name: formData.name,
      name: formData.name,
      user_email: formData.email,
      reply_to: formData.email,
      email: formData.email,
      message: formData.message,
      to_name: 'Mainak',
    };

    emailjs
      .send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setStatus('Message sent');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setStatus('Failed to send. Email msaha4@asu.edu instead');
      });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contacts = [
    { icon: Mail, label: 'Email', value: 'msaha4@asu.edu', href: 'mailto:msaha4@asu.edu' },
    { icon: Phone, label: 'Phone', value: '623-414-8522', href: 'tel:623-414-8522' },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/mainaksaha08',
      href: 'https://www.linkedin.com/in/mainaksaha08/',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/MAINAKSAHA07',
      href: 'https://github.com/MAINAKSAHA07',
    },
    {
      icon: Globe,
      label: 'Website',
      value: 'mainaksaha.in',
      href: 'https://mainaksaha.in',
    },
  ];

  return (
    <section id="contact" className="section-padding relative z-20">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-lede">Reach out about roles, collaborations, or products in production.</p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="space-y-5">
              {contacts.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-control border border-[var(--hairline)] bg-ink-raised">
                    <item.icon className="h-[18px] w-[18px] text-ink-muted" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="mono-meta">{item.label}</p>
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="link-quiet text-[15px]">
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-[15px] text-ink-secondary">Prefer a full CV</p>
              <a
                href={mainResumePdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-nav mt-3"
              >
                Download Resume
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block text-[13px] text-ink-secondary">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block text-[13px] text-ink-secondary">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-[13px] text-ink-secondary">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              <Send className="h-4 w-4" strokeWidth={1.5} />
              Send Message
            </button>
            {status && <p className="text-[14px] text-ink-secondary">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
