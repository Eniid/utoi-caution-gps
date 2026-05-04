import type { ReactNode } from 'react';

type ReassureProps = {
  icon: ReactNode;
  title: string;
  desc: string;
};

export function Reassure({ icon, title, desc }: ReassureProps) {
  return (
    <div className="reassure-item">
      <div className="ico">{icon}</div>
      <div>
        <div className="ttl">{title}</div>
        <div className="desc">{desc}</div>
      </div>
    </div>
  );
}
