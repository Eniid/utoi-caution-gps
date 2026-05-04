type StepsProps = {
  current?: number;
  total?: number;
};

export function Steps({ current = 1, total = 3 }: StepsProps) {
  return (
    <div className="steps" role="list" aria-label={`Étape ${current} sur ${total}`}>
      {Array.from({ length: total }, (_, i) => {
        const cls =
          i + 1 === current ? 'step-dot active' : i + 1 < current ? 'step-dot done' : 'step-dot';
        return <div key={i} className={cls} role="listitem" aria-current={i + 1 === current ? 'step' : undefined} />;
      })}
    </div>
  );
}
