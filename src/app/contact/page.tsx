'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Loader2 } from 'lucide-react';
import { siteConfig } from '@/config/siteConfig';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          inquiry_type: formData.program || 'general',
          message: formData.message,
          horse_name: null
        }),
      });

      if (!response.ok) throw new Error('Failed to submit');

      setFormSubmitted(true);
      setFormData({ name: '', email: '', phone: '', program: '', message: '' });
    } catch (err: unknown) {
      console.error('Error submitting form:', err);
      setFormError('There was an error sending your message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    'w-full bg-white border border-cream-300 rounded-lg px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20 transition-colors';

  return (
    <div className="bg-cream-50">
      {/* Hero Section */}
      <section
        className="relative py-24 md:py-32 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #faf7ef 0%, #f4eee1 100%)' }}
      >
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-semibold text-stone-900 leading-tight tracking-tight mb-6">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-stone-600 max-w-2xl mx-auto">
            Have questions about our programs? Ready to schedule an experience?
            We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-cream-100 p-8 rounded-xl border border-cream-300">
              <h2 className="font-headline text-3xl font-semibold text-stone-900 leading-tight mb-6">Send Us a Message</h2>

              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-red-800/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-red-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-headline text-2xl font-semibold text-stone-900 mb-2">Message Sent!</h3>
                  <p className="text-stone-600 mb-6">We&apos;ll get back to you within 24-48 hours.</p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="text-red-800 hover:text-red-900 font-medium transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={inputClassName}
                      placeholder="Jane Smith"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Email *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClassName}
                        placeholder="jane@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputClassName}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">I&apos;m Interested In</label>
                    <select
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className={inputClassName}
                    >
                      <option value="">Select a topic (optional)</option>
                      <option value="lessons">Lessons</option>
                      <option value="experiences">Experiences (help me choose)</option>
                      <option value="groundwork">Groundwork</option>
                      <option value="no-words">No Words</option>
                      <option value="no-reins">No Reins</option>
                      <option value="dust-and-leather">Dust & Leather</option>
                      <option value="corporate">Corporate Programs</option>
                      <option value="mustang">Mustang Immersion</option>
                      <option value="adoption">Horse Adoption</option>
                      <option value="boarding">Boarding Inquiry</option>
                      <option value="general">General Question</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`${inputClassName} resize-none`}
                      placeholder="Tell us about what you're looking for..."
                    />
                  </div>

                  {formError && (
                    <div className="p-4 bg-red-800/10 border border-red-800/30 rounded-lg text-red-900 text-sm">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-6 py-4 bg-red-800 hover:bg-red-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Sending...
                      </>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-headline text-3xl font-semibold text-stone-900 leading-tight mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-800/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="text-red-800" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-900">Phone</h4>
                      <a href={`tel:${siteConfig.contact.phone}`} className="text-stone-600 hover:text-red-800 transition-colors">
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-800/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="text-red-800" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-900">Email</h4>
                      <a href={`mailto:${siteConfig.contact.email}`} className="text-stone-600 hover:text-red-800 transition-colors">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-800/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-red-800" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-900">Location</h4>
                      <p className="text-stone-600">{siteConfig.contact.location}</p>
                      <p className="text-stone-500 text-sm">{siteConfig.contact.locationNote}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-800/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="text-red-800" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-stone-900">Visiting Hours</h4>
                      <p className="text-stone-600">{siteConfig.hours.weekends}</p>
                      <p className="text-stone-600">{siteConfig.hours.weekdays}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* FAQ Preview */}
              <div className="bg-cream-100 p-8 rounded-xl border border-cream-300">
                <h3 className="font-headline text-2xl font-semibold text-stone-900 leading-tight mb-4">Common Questions</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">Do I need horse experience?</h4>
                    <p className="text-stone-600 text-sm">
                      No! All our programs are designed for participants of all experience levels.
                      Many activities are on the ground and don&apos;t require any prior horse knowledge.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">What should I wear?</h4>
                    <p className="text-stone-600 text-sm">
                      Closed-toe shoes are required. Dress comfortably and weather-appropriately—we&apos;re
                      outdoors!
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-stone-900 mb-1">How do I schedule a program?</h4>
                    <p className="text-stone-600 text-sm">
                      Fill out the form or give us a call. We&apos;ll have a brief discovery conversation
                      to understand your goals, then propose dates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
