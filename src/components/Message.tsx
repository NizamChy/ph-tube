import type { ReactNode } from "react";

export const Message = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="px-5 py-20 text-center">
    <h2 className="text-2xl font-bold">{title}</h2>
    <div className="mt-3 text-soft">{children}</div>
  </div>
);
