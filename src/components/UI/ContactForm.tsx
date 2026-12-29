import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/projects';
import PopButton from './PopButton';

const enquirySchema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(80),
  businessName: z.string().trim().min(2, 'Please enter your business name.').max(100),
  email: z.string().trim().email('Please enter a valid email address.'),
  websiteType: z.enum([
    'Business Website',
    'E-Commerce Store',
    'Management Portal / CRM',
    'Custom Web Application',
  ]),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please describe your project (at least 15 characters).')
    .max(2000),
  budget: z.string().trim().max(60).optional(),
  websiteHoneypot: z.string().max(0).optional(), // Spam trap
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export default function ContactForm() {
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      websiteType: 'Business Website',
      websiteHoneypot: '',
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    if (submitState === 'loading') return;
    setSubmitState('loading');
    setServerMessage('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        setSubmitState('error');
        setServerMessage(
          result.error || 'Unable to submit enquiry right now. Please try again or email directly.'
        );
        return;
      }

      setSubmitState('success');
      setServerMessage(result.message || 'Your project enquiry has been sent successfully.');
      reset();
    } catch {
      setSubmitState('error');
      setServerMessage('Network error while contacting the enquiry server. Please try again.');
    }
  };

  return (
    <div className="meeting-panel">
      <div className="room-overlay-eyebrow">Meeting Room · Project Enquiry</div>
      <h2 className="serif" style={{ fontSize: '1.45rem', marginBottom: '0.25rem' }}>
        {DEVELOPER_PROFILE.meetingQuote}
      </h2>
      <p style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '1rem' }}>
        Share your requirements below and I will respond to your email.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
          {...register('websiteHoneypot')}
        />

        <div className="form-field">
          <label htmlFor="customerName">Customer Name</label>
          <input id="customerName" type="text" placeholder="Your full name" {...register('customerName')} />
          {errors.customerName && <p className="field-error">{errors.customerName.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="businessName">Business Name</label>
          <input id="businessName" type="text" placeholder="Your company or brand" {...register('businessName')} />
          {errors.businessName && <p className="field-error">{errors.businessName.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="you@company.com" {...register('email')} />
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="websiteType">Website Type</label>
          <select id="websiteType" {...register('websiteType')}>
            <option value="Business Website">Business Website</option>
            <option value="E-Commerce Store">E-Commerce Store</option>
            <option value="Management Portal / CRM">Management Portal / CRM</option>
            <option value="Custom Web Application">Custom Web Application</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="projectDescription">Project Description</label>
          <textarea
            id="projectDescription"
            rows={3}
            placeholder="Describe your goals, key pages, or features..."
            {...register('projectDescription')}
          />
          {errors.projectDescription && (
            <p className="field-error">{errors.projectDescription.message}</p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="budget">Estimated Budget (Optional)</label>
          <input id="budget" type="text" placeholder="e.g. $500 – $1,500" {...register('budget')} />
        </div>

        <PopButton
          type="submit"
          variant="emerald"
          size="md"
          style={{ width: '100%' }}
          disabled={submitState === 'loading'}
        >
          {submitState === 'loading' ? (
            <>
              <Loader2 size={15} className="spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <Send size={14} />
              <span>LET&apos;S DISCUSS MY PROJECT</span>
            </>
          )}
        </PopButton>
      </form>

      {submitState === 'success' && (
        <div
          role="status"
          style={{
            marginTop: '0.85rem',
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(62, 214, 114, 0.14)',
            border: '1px solid rgba(62, 214, 114, 0.4)',
            color: '#96f5b4',
            fontSize: '12px',
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'flex-start',
          }}
        >
          <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{serverMessage}</span>
        </div>
      )}

      {submitState === 'error' && (
        <div
          role="alert"
          style={{
            marginTop: '0.85rem',
            padding: '0.75rem',
            borderRadius: '8px',
            background: '#fef2f2',
            color: '#991b1b',
            fontSize: '12px',
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'flex-start',
          }}
        >
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{serverMessage}</span>
        </div>
      )}
    </div>
  );
}
