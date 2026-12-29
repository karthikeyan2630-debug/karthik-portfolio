import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  X,
  Plus,
  Trash2,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import PopButton from './PopButton';

export interface VillageFeatureBuilding {
  id: string;
  name: string;
  plainLabel: string;
  description: string;
  color: string;
}

const FEATURE_BUILDINGS: VillageFeatureBuilding[] = [
  {
    id: 'login-tower',
    name: 'Login Tower',
    plainLabel: 'user accounts & secure login',
    description: 'Sign up, sign in, and role-based permissions.',
    color: '#5ec8ff',
  },
  {
    id: 'payment-mine',
    name: 'Payment Mine',
    plainLabel: 'online payments & billing',
    description: 'Checkout, invoices, and payment tracking.',
    color: '#f5c542',
  },
  {
    id: 'admin-castle',
    name: 'Admin Castle',
    plainLabel: 'an admin dashboard',
    description: 'Manage users, records, orders, and content.',
    color: '#b455e6',
  },
  {
    id: 'booking-sanctuary',
    name: 'Booking Sanctuary',
    plainLabel: 'appointment scheduling',
    description: 'Calendar slots, bookings, and confirmations.',
    color: '#3ed672',
  },
  {
    id: 'ai-forge',
    name: 'AI Assistant Forge',
    plainLabel: 'smart AI automation',
    description: 'Chat assistant, smart search, or data insights.',
    color: '#ff9933',
  },
  {
    id: 'analytics-tower',
    name: 'Analytics Watchtower',
    plainLabel: 'live business reports',
    description: 'Track visits, sales, and daily metrics.',
    color: '#79e2c6',
  },
];

const designSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.string().trim().email('Please enter a valid email address.'),
  notes: z.string().trim().max(1500).optional(),
  honeypot: z.string().max(0).optional(),
});

type DesignFormValues = z.infer<typeof designSchema>;

interface DesignVillageModalProps {
  selectedIds: string[];
  onToggleFeature: (id: string) => void;
  onClose: () => void;
}

export default function DesignVillageModal({
  selectedIds,
  onToggleFeature,
  onClose,
}: DesignVillageModalProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [serverMsg, setServerMsg] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<DesignFormValues>({
    resolver: zodResolver(designSchema),
    defaultValues: { honeypot: '' },
  });

  const selectedBuildings = FEATURE_BUILDINGS.filter((b) => selectedIds.includes(b.id));

  const plainSummary =
    selectedBuildings.length === 0
      ? 'Tap or drag buildings into your plot to choose what your website needs.'
      : `You are planning a custom web project with ${selectedBuildings
          .map((b) => b.plainLabel)
          .join(', ')}.`;

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const featureId = e.dataTransfer.getData('text/plain');
    if (featureId && !selectedIds.includes(featureId)) {
      onToggleFeature(featureId);
    }
  };

  const onSubmit = async (data: DesignFormValues) => {
    if (submitState === 'loading') return;
    if (selectedBuildings.length === 0) {
      setSubmitState('error');
      setServerMsg('Please pick at least one feature building for your plot first.');
      return;
    }

    setSubmitState('loading');
    setServerMsg('');

    const payload = {
      customerName: data.name,
      businessName: 'Custom Village Project',
      email: data.email,
      websiteType: 'Custom Web Application' as const,
      projectDescription: [
        `Selected Features: ${selectedBuildings.map((b) => b.name).join(', ')}`,
        `Summary: ${plainSummary}`,
        data.notes ? `Notes: ${data.notes}` : '',
      ]
        .filter(Boolean)
        .join('\n'),
      websiteHoneypot: data.honeypot,
    };

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitState('error');
        setServerMsg(json.error || 'Could not send enquiry right now.');
        return;
      }
      setSubmitState('success');
      setServerMsg(json.message || 'Your custom project plan has been sent to Karthik!');
      reset();
    } catch {
      setSubmitState('error');
      setServerMsg('Network error reaching the enquiry service.');
    }
  };

  return (
    <div
      className="coc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Design Your Village Project"
      onClick={onClose}
    >
      <div className="coc-wood-modal" style={{ maxWidth: '920px' }} onClick={(e) => e.stopPropagation()}>
        <div className="coc-modal-header">
          <div>
            <h2>Design Your Village</h2>
            <p style={{ fontSize: '12px', color: '#cbb99a' }}>
              Tap or drag feature buildings onto your empty plot to plan your website.
            </p>
          </div>
          <PopButton variant="danger" size="sm" onClick={onClose} aria-label="Close">
            <X size={16} />
          </PopButton>
        </div>

        <div className="design-grid">
          {/* Feature Palette */}
          <div>
            <div style={{ fontSize: '11px', color: '#f5c542', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              Available Feature Buildings
            </div>
            <div className="feature-palette">
              {FEATURE_BUILDINGS.map((b) => {
                const picked = selectedIds.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData('text/plain', b.id)}
                    onClick={() => onToggleFeature(b.id)}
                    className={`feature-tile ${picked ? 'picked' : ''}`}
                  >
                    <div className="feature-tile-head">
                      <span className="feature-dot" style={{ background: b.color }} />
                      <strong>{b.name}</strong>
                      {picked ? <Trash2 size={13} color="#fca5a5" /> : <Plus size={13} color="#3ed672" />}
                    </div>
                    <span>{b.description}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Empty Plot Dropzone + Plain-Language Summary + Form */}
          <div style={{ display: 'grid', gap: '0.9rem' }}>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`plot-dropzone ${isDragOver ? 'drag-over' : ''}`}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#f5c542', fontSize: '12px', fontWeight: 600 }}>
                <Sparkles size={14} />
                <span>Your Project Plot ({selectedBuildings.length} selected)</span>
              </div>
              <p style={{ fontSize: '12px', color: '#fbf2df', marginTop: '0.35rem' }}>
                {plainSummary}
              </p>
              {selectedBuildings.length > 0 && (
                <div className="tag-list" style={{ margin: '0.6rem 0 0' }}>
                  {selectedBuildings.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      className="tag-chip"
                      style={{ cursor: 'pointer', border: '1px solid #f5c542' }}
                      onClick={() => onToggleFeature(b.id)}
                      title="Click to remove"
                    >
                      {b.name} ×
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="design-form" noValidate>
              <input type="text" tabIndex={-1} aria-hidden="true" style={{ display: 'none' }} {...register('honeypot')} />
              <div className="form-field">
                <label htmlFor="dv-name">Your Name</label>
                <input id="dv-name" type="text" placeholder="Your name" {...register('name')} />
                {errors.name && <p className="field-error">{errors.name.message}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="dv-email">Your Email</label>
                <input id="dv-email" type="email" placeholder="you@business.com" {...register('email')} />
                {errors.email && <p className="field-error">{errors.email.message}</p>}
              </div>
              <div className="form-field">
                <label htmlFor="dv-notes">Project Notes (Optional)</label>
                <textarea id="dv-notes" rows={2} placeholder="Timeline, business goals, or questions..." {...register('notes')} />
              </div>

              <PopButton type="submit" variant="emerald" size="md" style={{ width: '100%' }} disabled={submitState === 'loading'}>
                {submitState === 'loading' ? (
                  <>
                    <Loader2 size={14} className="spin" />
                    <span>Sending Plan...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Project Plan</span>
                  </>
                )}
              </PopButton>
            </form>

            {submitState === 'success' && (
              <div role="status" className="design-feedback ok">
                <CheckCircle2 size={15} />
                <span>{serverMsg}</span>
              </div>
            )}
            {submitState === 'error' && (
              <div role="alert" className="design-feedback err">
                <AlertCircle size={15} />
                <span>{serverMsg}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
