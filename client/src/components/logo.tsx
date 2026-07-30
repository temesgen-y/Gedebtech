import { Link } from "wouter";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  linkToHome?: boolean;
  testId?: string;
  /** "md" is the standard header/footer mark; "sm" is a compact badge for partner strips. */
  size?: "sm" | "md";
}

const sizeStyles = {
  md: { word: "text-2xl lg:text-3xl", tagline: "text-[10px] lg:text-xs", rule: "w-8" },
  sm: { word: "text-sm", tagline: "text-[7px]", rule: "w-4" },
} as const;

export function Logo({ className = "", showTagline = true, linkToHome = true, testId = "link-logo", size = "md" }: LogoProps) {
  const styles = sizeStyles[size];

  const logoContent = (
    <div className={`flex flex-col items-center justify-center ${className} overflow-visible`}>
      {/* Main Logo Text - GedebTech as one word */}
      <div className="flex items-center gap-0 leading-[1.1] whitespace-nowrap">
        <span
          className={`${styles.word} font-bold tracking-tight inline-block`}
          style={{
            color: '#22589D', // Fallback color
            background: 'linear-gradient(135deg, #22589D 0%, #1a4680 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            display: 'inline-block',
            lineHeight: '1.1',
          }}
        >
          Gedeb
        </span>
        <span
          className={`${styles.word} font-bold tracking-tight inline-block`}
          style={{
            color: '#52A645', // Fallback color
            background: 'linear-gradient(135deg, #52A645 0%, #3d7d33 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            display: 'inline-block',
            lineHeight: '1.1',
          }}
        >
          Tech
        </span>
      </div>
      
      {/* SOLUTIONS Tagline with lines */}
      {showTagline && (
        <div className="flex items-center gap-2 mt-1 w-full justify-center overflow-visible">
          <div className={`h-px ${styles.rule} bg-[#7A7A7A] flex-shrink-0`}></div>
          <span
            className={`${styles.tagline} tracking-widest uppercase font-light whitespace-nowrap leading-tight`}
            style={{ color: '#7A7A7A' }}
          >
            SOLUTIONS
          </span>
          <div className={`h-px ${styles.rule} bg-[#7A7A7A] flex-shrink-0`}></div>
        </div>
      )}
    </div>
  );

  if (linkToHome) {
    return (
      <Link href="/" className="flex items-center overflow-visible" data-testid={testId}>
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}