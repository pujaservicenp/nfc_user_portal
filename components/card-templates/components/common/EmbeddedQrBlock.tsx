import React, { useMemo } from 'react';
import { ProfileData } from '../../types/card';
import { buildShareUrl } from '../../utils/cardActions';
import { QrCodeDisplay } from './QrCodeDisplay';

interface EmbeddedQrBlockProps {
  profile: ProfileData;
  templateId: string;
  onOpenQr: () => void;
  containerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  qrWrapperClassName?: string;
  qrDark?: string;
  qrLight?: string;
  qrSize?: number;
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  actionClassName?: string;
}

export const EmbeddedQrBlock: React.FC<EmbeddedQrBlockProps> = ({
  profile,
  templateId,
  onOpenQr,
  containerClassName = 'p-3 rounded-2xl border border-slate-200 bg-slate-50',
  titleClassName = 'text-xs font-semibold text-slate-900',
  subtitleClassName = 'text-[10px] text-slate-500 mt-0.5',
  qrWrapperClassName = 'rounded-lg overflow-hidden bg-white p-1 border border-slate-200 shrink-0',
  qrDark = '#0f172a',
  qrLight = '#ffffff',
  qrSize = 56,
  title = 'Scan Digital Card',
  subtitle = 'Point camera to open or save contact',
  actionLabel = 'Enlarge QR',
  actionClassName = 'text-[10px] font-semibold underline underline-offset-2 mt-1.5 inline-block',
}) => {
  const shareUrl = useMemo(
    () => (typeof window !== 'undefined' ? buildShareUrl(profile, templateId) : 'https://cardcraft.studio'),
    [profile, templateId]
  );

  return (
    <button
      type="button"
      onClick={onOpenQr}
      className={`w-full text-left flex items-center justify-between gap-3 transition ${containerClassName}`}
      aria-label="Enlarge visiting card QR code"
    >
      <div className="min-w-0">
        <p className={titleClassName}>{title}</p>
        <p className={subtitleClassName}>{subtitle}</p>
        <span className={actionClassName}>{actionLabel}</span>
      </div>
      <div className={qrWrapperClassName}>
        <QrCodeDisplay value={shareUrl} size={qrSize} darkColor={qrDark} lightColor={qrLight} />
      </div>
    </button>
  );
};
