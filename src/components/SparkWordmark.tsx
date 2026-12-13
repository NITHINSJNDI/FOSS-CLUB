interface SparkWordmarkProps {
  text?: string;
  className?: string;
}

export function SparkWordmark({
  text = 'FOSS CLUB CIT CHENNAI',
  className = '',
}: SparkWordmarkProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center px-4 py-2 select-none ${className}`}
    >
      <span
        style={{
          filter: 'drop-shadow(0 0 10px rgba(34, 179, 79, 0.25))',
        }}
        className="relative font-['Syne',_'Space_Grotesk',_sans-serif] text-[clamp(1.05rem,3.6vw,2.1rem)] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em]"
      >
        {text === 'FOSS CLUB CIT CHENNAI' ? (
          <>
            <span className="text-[#FFFFFF]">FOSS CLUB</span>{' '}
            <span className="text-[#4ADE80]">CIT CHENNAI</span>
          </>
        ) : (
          <span className="text-[#FFFFFF]">{text}</span>
        )}
      </span>
    </div>
  );
}
