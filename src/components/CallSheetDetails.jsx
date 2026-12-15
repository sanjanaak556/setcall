import { ArrowLeft, Pencil, Printer, Share2 } from "lucide-react"
import { isEditable } from "../utils/callSheet"
import CallSheetPreview from "./CallSheetPreview"
import PrintStyles from "./PrintStyles"

function CallSheetDetails({
  data,
  sharedView = false,
  onBack,
  onEdit,
  onShare,
  onPrint,
  shareMessage
}) {
  if (sharedView) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
                SC
              </div>
              <div>
                <h1 className="text-xl font-bold">SetCall</h1>
                <p className="text-xs tracking-wide text-slate-500">
                  PRODUCTION WORKSPACE
                </p>
              </div>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              Shared Call Sheet
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-slate-500">
              Production Details
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              {data.filmName}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              View the shooting schedule and cast information below.
            </p>
          </div>
          <CallSheetPreview data={data} onPrint={onPrint} sharedView />
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-5 py-5 text-sm font-semibold text-slate-700">
            SetCall
          </div>
        </footer>
        <PrintStyles />
      </div>
    )
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft size={17} />
            Back to My Call Sheets
          </button>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Call Sheet Details
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Complete shooting schedule and cast information.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Share2 size={17} />
            Share
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            <Printer size={17} />
            Print
          </button>
          {isEditable(data.shootDate) && (
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Pencil size={17} />
              Edit
            </button>
          )}
        </div>
      </div>

      <CallSheetPreview
        data={data}
        onPrint={onPrint}
        onShare={onShare}
        shareMessage={shareMessage}
      />
    </>
  )
}

export default CallSheetDetails
