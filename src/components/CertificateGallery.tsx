import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import {
  certificatePhotos,
  type CertificatePhoto,
} from "../data/certificates";
import { Reveal } from "./Reveal";

function CertificateLightbox({
  certificate,
  onClose,
}: {
  certificate: CertificatePhoto;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certificate-dialog-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          dialogRef.current?.close();
        }
      }}
      className="m-auto max-h-[92vh] w-[min(94vw,58rem)] max-w-none overflow-y-auto rounded-2xl border border-line bg-panel p-3 text-fg shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm"
    >
      <div onClick={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 px-1 pb-3 pt-2">
          <div>
            <h3
              id="certificate-dialog-title"
              className="text-sm font-semibold text-fg"
            >
              {certificate.title}
            </h3>
            <p className="mt-1 text-[11px] leading-relaxed text-muted">
              {certificate.issuer} · {certificate.date} ·{" "}
              <span className="font-mono">{certificate.credentialId}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close certificate viewer"
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-muted transition-colors hover:text-fg"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        <img
          src={certificate.image}
          alt={certificate.alt}
          className="mx-auto block max-h-[76vh] w-auto max-w-full rounded-xl object-contain"
        />
      </div>
    </dialog>
  );
}

export function CertificateGallery() {
  const [active, setActive] = useState<CertificatePhoto | null>(null);

  return (
    <Reveal>
      <div className="panel-card p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold">
              Certificate gallery
            </h3>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted">
              ASEAN GeoAI Fusion 2026 — Foundation Track, Advance Track, and
              GeoAI Explorer. Select a certificate to view it in full.
            </p>
          </div>
          <span className="chip">Issued 2026</span>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {certificatePhotos.map((certificate) => (
            <li key={certificate.id}>
              <button
                type="button"
                onClick={() => setActive(certificate)}
                aria-haspopup="dialog"
                aria-label={`View ${certificate.title} certificate`}
                className="group block w-full overflow-hidden rounded-xl border border-line bg-panel-2/40 text-left transition-colors hover:border-accent/40"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e8eef7] p-2">
                  <img
                    src={certificate.image}
                    alt={certificate.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full rounded-md object-contain"
                  />
                  <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md border border-white/25 bg-slate-950/75 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    View
                    <ArrowUpRight size={10} aria-hidden="true" />
                  </span>
                </div>
                <div className="p-3.5">
                  <p className="text-[12px] font-semibold leading-snug text-fg">
                    {certificate.title}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-snug text-muted">
                    {certificate.issuer}
                  </p>
                  <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
                    {certificate.date} · {certificate.credentialId}
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active ? (
        <CertificateLightbox
          certificate={active}
          onClose={() => setActive(null)}
        />
      ) : null}
    </Reveal>
  );
}
