import { cn } from '../../lib/bankshield-utils';

interface IndiaFlagProps {
  size?: number;
  className?: string;
}

export const IndiaFlag = ({ size = 24, className }: IndiaFlagProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={cn('inline-block', className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Saffron stripe */}
      <rect width="32" height="10.67" fill="#FF9933" />
      
      {/* White stripe */}
      <rect y="10.67" width="32" height="10.67" fill="#FFFFFF" />
      
      {/* Green stripe */}
      <rect y="21.33" width="32" height="10.67" fill="#138808" />
      
      {/* Ashoka Chakra */}
      <circle cx="16" cy="16" r="4.5" fill="none" stroke="#000080" strokeWidth="0.5" />
      {[...Array(24)].map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x1 = 16 + 4.5 * Math.cos(angle);
        const y1 = 16 + 4.5 * Math.sin(angle);
        const x2 = 16 + 1.5 * Math.cos(angle);
        const y2 = 16 + 1.5 * Math.sin(angle);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#000080"
            strokeWidth="0.3"
          />
        );
      })}
    </svg>
  );
};
