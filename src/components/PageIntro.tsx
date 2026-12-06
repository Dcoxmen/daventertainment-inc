type PageIntroProps = {
  label: string;
  title: string;
  children?: React.ReactNode;
};

export default function PageIntro({ label, title, children }: PageIntroProps) {
  return (
    <div className="mb-12 max-w-3xl md:mb-16 short:mb-8">
      <p className="mb-4 font-code-label text-code-label uppercase text-primary short:mb-2">
        {label}
      </p>
      <h1 className="font-display text-[40px] leading-[1.08] font-extrabold tracking-tight md:text-[64px] short:text-[36px]">
        {title}
      </h1>
      {children && (
        <p className="mt-5 max-w-[65ch] text-body-md text-on-surface-variant md:text-body-lg short:mt-3 short:text-body-md">
          {children}
        </p>
      )}
    </div>
  );
}
