import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { Document, pdfjs } from 'react-pdf';

const PDFViewer = ({ pdfUrl }: { pdfUrl: string }) => {

  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
  ).toString();

  return (
    <div style={{ height: "750px" }}>
      <Document file={pdfUrl}></Document>
    </div>
  );
};

export default PDFViewer;
