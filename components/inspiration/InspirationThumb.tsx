interface InspirationThumbProps {
  /** One of the t1..t6 gradient tone classes defined in styles/globals.css */
  tone: string;
  label: string;
}

export function InspirationThumb({ tone, label }: InspirationThumbProps) {
  return (
    <div className={`thumb ${tone}`}>
      <span>{label}</span>
    </div>
  );
}
