import { Printer, Share2 } from "lucide-react"
import { formatCallTime, formatDate } from "../utils/callSheet"

function CallSheetPreview({
  data,
  onPrint,
  onShare,
  sharedView = false,
  shareMessage = ""
}) {
  const {
    filmName,
    shootDayNumber,
    shootDate,
    location,
    callTime,
    scenes = [],
    castMembers = []
  } = data

  return (
    <div className="space-y-4">
      {!sharedView && (
        <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Call sheet details are ready!
        </p>
      )}

      <div className="print-area rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold tracking-wide text-white">
            CALL SHEET
          </span>
          <span className="text-xs font-bold tracking-widest text-slate-500">
            SHOOT DAY {String(Number(shootDayNumber)).padStart(2, "0")}
          </span>
        </div>

        <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          {filmName}
        </h3>

        <div className="my-5 border-t border-slate-200" />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shoot Date
            </p>
            <p className="text-sm font-semibold text-slate-800">
              {formatDate(shootDate)}
            </p>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              General Call Time
            </p>
            <p className="text-sm font-semibold text-slate-800">
              {formatCallTime(callTime)}
            </p>
          </div>
          <div className="sm:col-span-2">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shooting Location
            </p>
            <p className="text-sm font-semibold text-slate-800">{location}</p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h4 className="mb-4 text-lg font-bold text-slate-900">
            Scene Schedule
          </h4>
          {scenes.length === 0 ? (
            <p className="text-sm text-slate-500">No scenes scheduled.</p>
          ) : (
            <div className="space-y-3">
              {scenes.map((scene) => (
                <div
                  key={scene.id}
                  className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="sm:w-28">
                    <p className="text-xs font-bold uppercase text-slate-500">
                      Scene {scene.sceneNumber}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {formatCallTime(scene.time)}
                    </p>
                  </div>
                  <p className="text-sm text-slate-700">{scene.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <h4 className="mb-4 text-lg font-bold text-slate-900">
            Cast Call Schedule
          </h4>
          {castMembers.length === 0 ? (
            <p className="text-sm text-slate-500">No cast members added.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-3 py-3 font-semibold">Cast Member</th>
                    <th className="px-3 py-3 font-semibold">Character</th>
                    <th className="px-3 py-3 font-semibold">Call Time</th>
                  </tr>
                </thead>
                <tbody>
                  {castMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="border-b border-slate-200 last:border-0"
                    >
                      <td className="px-3 py-3 text-sm font-semibold text-slate-800">
                        {member.name}
                      </td>
                      <td className="px-3 py-3 text-sm text-slate-600">
                        {member.character}
                      </td>
                      <td className="px-3 py-3 text-sm font-semibold text-slate-800">
                        {formatCallTime(member.time)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="no-print flex flex-wrap justify-end gap-3">
        {!sharedView && (
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
          >
            <Share2 size={18} />
            Share Call Sheet
          </button>
        )}
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          <Printer size={18} />
          Print Call Sheet
        </button>
      </div>

      {shareMessage && (
        <p
          role="status"
          className="no-print rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          {shareMessage}
        </p>
      )}
    </div>
  )
}

export default CallSheetPreview
