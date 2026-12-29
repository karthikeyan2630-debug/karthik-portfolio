import type { ReactNode } from 'react';

interface FrameProps {
  screenshotUrl?: string;
  alt: string;
  missingNote?: string;
  size?: 'sm' | 'lg';
  className?: string;
  children?: ReactNode;
}

export function LaptopFrame({
  screenshotUrl,
  alt,
  missingNote,
  size = 'lg',
  className = '',
  children,
}: FrameProps) {
  return (
    <div className={`zi-laptop zi-laptop--${size} ${className}`}>
      <div className="zi-laptop-lid">
        <div className="zi-laptop-camera" aria-hidden="true" />
        <div className="zi-laptop-screen">
          {screenshotUrl ? (
            <img src={screenshotUrl} alt={alt} className="zi-frame-img" loading="lazy" />
          ) : (
            <div className="zi-frame-placeholder">
              <span className="zi-add-tag">{missingNote || '[ADD: real screenshot]'}</span>
            </div>
          )}
          {children}
        </div>
      </div>
      <div className="zi-laptop-base" aria-hidden="true">
        <div className="zi-laptop-notch" />
      </div>
    </div>
  );
}

export function PhoneFrame({
  screenshotUrl,
  alt,
  missingNote,
  className = '',
  children,
}: Omit<FrameProps, 'size'>) {
  return (
    <div className={`zi-phone ${className}`}>
      <div className="zi-phone-island" aria-hidden="true" />
      <div className="zi-phone-screen">
        {screenshotUrl ? (
          <img src={screenshotUrl} alt={alt} className="zi-frame-img" loading="lazy" />
        ) : (
          <div className="zi-frame-placeholder">
            <span className="zi-add-tag">{missingNote || '[ADD: mobile screenshot]'}</span>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

