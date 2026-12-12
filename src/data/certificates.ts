import geoaiExplorer from "../assets/certificates/geoai-explorer-2026.jpg";
import geoaiFoundation from "../assets/certificates/geoai-fusion-2026-foundation-track.jpg";
import geoaiAdvance from "../assets/certificates/geoai-fusion-2026-advance-track.jpg";

export interface CertificatePhoto {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  image: string;
  alt: string;
}

export const certificatePhotos: CertificatePhoto[] = [
  {
    id: "geoai-advance",
    title: "ASEAN GeoAI Fusion 2026 — Advance Track",
    issuer: "Malaysian Communications and Multimedia Commission (MCMC)",
    date: "21–23 July 2026",
    credentialId: "AGAIF2026-BC2-0229",
    image: geoaiAdvance,
    alt: "Certificate of participation awarded to Myint Myat Thu for the ASEAN GeoAI Fusion 2026 Advance Track bootcamp.",
  },
  {
    id: "geoai-explorer",
    title: "Certificate of GeoAI Explorer",
    issuer: "Universiti Malaya–Wales · ASEAN GeoAI Fusion 2026",
    date: "22 September 2026",
    credentialId: "E-C-MM-132-192",
    image: geoaiExplorer,
    alt: "Certificate of GeoAI Explorer awarded to Myint Myat Thu by Universiti Malaya–Wales.",
  },
  {
    id: "geoai-foundation",
    title: "ASEAN GeoAI Fusion 2026 — Foundation Track",
    issuer: "Malaysian Communications and Multimedia Commission (MCMC)",
    date: "7–9 July 2026",
    credentialId: "AGAIF2026-BC1-0275",
    image: geoaiFoundation,
    alt: "Certificate of participation awarded to Myint Myat Thu for the ASEAN GeoAI Fusion 2026 Foundation Track bootcamp.",
  },
];
