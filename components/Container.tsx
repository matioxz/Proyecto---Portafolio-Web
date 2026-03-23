import { ReactNode } from "react";

interface ContainerProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Container({ id, className = "", children }: ContainerProps) {
  return (
    <section id={id} className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>
      {children}
    </section>
  );
}
