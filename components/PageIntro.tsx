import type { ReactNode } from "react";

export default function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) { return <div className="page-intro"><div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>; }
