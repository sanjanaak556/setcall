function PrintStyles() {
  return (
    <style>{`
      @page {
        size: A4;
        margin: 15mm;
      }

      @media print {
        body {
          background: white !important;
          color: black !important;
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }

        body * {
          visibility: hidden;
        }

        .print-area,
        .print-area * {
          visibility: visible;
        }

        .print-area {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          padding: 0 !important;
          margin: 0 !important;
          border: none !important;
          border-radius: 0 !important;
          background: white !important;
          box-shadow: none !important;
          color: black !important;
        }

        .no-print {
          display: none !important;
        }

        .print-area h3,
        .print-area h4,
        .print-area p,
        .print-area td,
        .print-area th {
          color: black !important;
        }

        .print-area .rounded-full {
          background: #0f172a !important;
          color: white !important;
          border: none !important;
          padding: 6px 12px !important;
        }

        .print-area > div {
          break-inside: avoid;
        }

        .print-area table {
          width: 100%;
          border-collapse: collapse;
        }

        .print-area th,
        .print-area td {
          border-bottom: 1px solid #d1d5db;
          padding: 9px 8px;
          text-align: left;
        }

        .print-area tr {
          break-inside: avoid;
        }
      }
    `}</style>
  )
}

export default PrintStyles
