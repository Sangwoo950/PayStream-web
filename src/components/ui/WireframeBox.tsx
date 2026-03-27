import type { ReactNode } from "react";

type Props = {
  label?: string;
  className?: string;
  children: ReactNode;
};

export function WireframeBox({ label, className = "", children }: Props) {
  return (
    <div className={`wireframe-box ${className}`}>
      {label ? <span className="wireframe-label">{label}</span> : null}
      {children}
    </div>
  );
}
