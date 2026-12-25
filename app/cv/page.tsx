import PageIntro from "@/components/PageIntro";

export default function CVPage() {
  return <div className="section-shell inner-page cv-page">
    <PageIntro eyebrow="DOCUMENT / CV" title={<>A closer look at my<br/><span className="serif-accent">experience and skills.</span></>} description="Preview my current curriculum vitae below. You can download the PDF once you've reviewed it." />
    <section className="cv-preview-panel" aria-label="CV PDF preview">
      <div className="cv-preview-top"><div><span className="cv-file-dot"/> PRERIT-PANDEY-CV.PDF</div><span>PDF PREVIEW</span></div>
      <iframe className="cv-pdf-frame" src="/Prerit-Pandey-CV.pdf#toolbar=0&navpanes=0" title="Prerit Pandey CV PDF preview" />
      <div className="cv-download-row">
        <div><strong>Finished reviewing?</strong><p>Download a copy of my CV as a PDF.</p></div>
        <a className="button button-dark" href="/Prerit-Pandey-CV.pdf" download="Prerit-Pandey-CV.pdf">Download CV <span>↓</span></a>
      </div>
    </section>
  </div>;
}
