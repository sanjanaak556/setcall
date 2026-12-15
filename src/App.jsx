import { useState } from "react"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import CallSheetDetails from "./components/CallSheetDetails"
import CallSheetForm from "./components/CallSheetForm"
import CallSheetList from "./components/CallSheetList"
import ConfirmModal from "./components/ConfirmModal"
import PrintStyles from "./components/PrintStyles"
import { getInitialSheets, getSharedSheet, isEditable } from "./utils/callSheet"

function App() {
  const [sharedData] = useState(getSharedSheet)
  const [initialStorage] = useState(getInitialSheets)
  const [sheets, setSheets] = useState(initialStorage.sheets)
  const [storageError, setStorageError] = useState(initialStorage.error)
  const [page, setPage] = useState("list")
  const [selectedSheet, setSelectedSheet] = useState(null)
  const [editingSheetId, setEditingSheetId] = useState(null)
  const [modal, setModal] = useState(null)
  const [shareMessage, setShareMessage] = useState("")

  const saveSheets = (nextSheets) => {
    setSheets(nextSheets)
    try {
      localStorage.setItem("setcallSheets", JSON.stringify(nextSheets))
      setStorageError("")
    } catch (error) {
      console.error("Unable to save call sheets:", error)
      setStorageError(
        "Your changes could not be saved in this browser. Keep this page open so you do not lose them."
      )
    }
  }

  const openNewSheet = () => {
    setEditingSheetId(null)
    setPage("form")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const openEditSheet = (sheet) => {
    if (!isEditable(sheet.shootDate)) return

    setEditingSheetId(sheet.id)
    setPage("form")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const openViewSheet = (sheet) => {
    setSelectedSheet(sheet)
    setPage("view")
    setShareMessage("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goToList = () => {
    setPage("list")
    setSelectedSheet(null)
    setEditingSheetId(null)
    setShareMessage("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSaveSheet = (data) => {
    const newSheet = {
      ...data,
      id: editingSheetId ?? Date.now(),
      success: true
    }

    const nextSheets = editingSheetId !== null
      ? sheets.map((sheet) =>
          sheet.id === editingSheetId ? newSheet : sheet
        )
      : [...sheets, newSheet]

    saveSheets(nextSheets)

    setSelectedSheet(newSheet)
    setPage("view")
    setEditingSheetId(null)
    setShareMessage("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const confirmDeleteSheet = () => {
    const sheetId = modal.sheet.id

    saveSheets(sheets.filter((sheet) => sheet.id !== sheetId))

    if (selectedSheet?.id === sheetId) {
      setSelectedSheet(null)
    }

    setModal(null)
  }

  const handleShare = async (sheet) => {
    const dataToShare = { ...sheet, success: true }
    const encodedData = encodeURIComponent(JSON.stringify(dataToShare))
    const shareUrl =
      `${window.location.origin}${window.location.pathname}#sheet=${encodedData}`

    try {
      await navigator.clipboard.writeText(shareUrl)
      setShareMessage("Shareable link copied successfully!")
    } catch {
      const promptValue = window.prompt("Copy your Call Sheet link:", shareUrl)
      setShareMessage(
        promptValue === null
          ? "Copy was cancelled. Try sharing again to copy the link."
          : "Copy the link shown above to share your Call Sheet."
      )
    }
  }

  const handlePrint = () => window.print()

  if (sharedData) {
    return <CallSheetDetails data={sharedData} sharedView onPrint={handlePrint} />
  }

  const editingSheet = sheets.find((sheet) => sheet.id === editingSheetId)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <button
            type="button"
            onClick={goToList}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white">
              SC
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                SetCall
              </h1>
              <p className="text-xs tracking-wide text-slate-500">
                PRODUCTION WORKSPACE
              </p>
            </div>
          </button>

          <nav className="flex items-center gap-5">
            <button
              type="button"
              onClick={goToList}
              className={`text-sm font-semibold ${
                page === "list"
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              My Call Sheets
            </button>
            {storageError ? (
              <span
                role="alert"
                className="hidden max-w-xs text-xs font-medium text-red-700 sm:inline"
              >
                {storageError}
              </span>
            ) : (
              <span className="hidden items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 sm:inline-flex">
                <CheckCircle2 size={14} />
                Saved in this browser
              </span>
            )}
          </nav>
        </div>
        {storageError && (
          <p role="alert" className="px-5 pb-3 text-xs font-medium text-red-700 sm:hidden">
            {storageError}
          </p>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        {page === "list" && (
          <CallSheetList
            sheets={sheets}
            onCreate={openNewSheet}
            onView={openViewSheet}
            onEdit={openEditSheet}
            onDelete={(sheet) => setModal({ type: "delete", sheet })}
          />
        )}

        {page === "form" && (
          <>
            <div className="mb-8">
              <button
                type="button"
                onClick={goToList}
                className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900"
              >
                <ArrowLeft size={17} />
                Back to My Call Sheets
              </button>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                {editingSheetId !== null
                  ? "Edit Call Sheet"
                  : "Create a New Call Sheet"}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Enter your shooting day details, scenes and cast information.
              </p>
            </div>
            <CallSheetForm
              key={editingSheetId ?? "new"}
              initialSheet={editingSheet}
              onSubmit={handleSaveSheet}
              onCancel={goToList}
            />
          </>
        )}

        {page === "view" && selectedSheet && (
          <CallSheetDetails
            data={selectedSheet}
            onBack={goToList}
            onEdit={() => openEditSheet(selectedSheet)}
            onShare={() => handleShare(selectedSheet)}
            onPrint={handlePrint}
            shareMessage={shareMessage}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-center sm:flex-row sm:px-8">
          <p className="text-sm font-semibold text-slate-700">SetCall</p>
          <p className="text-xs text-slate-500">
            Simple planning. Smoother productions.
          </p>
        </div>
      </footer>

      {modal?.type === "delete" && (
        <ConfirmModal
          title="Delete Call Sheet?"
          message={`Are you sure you want to delete "${modal.sheet.filmName}"? This action cannot be undone.`}
          confirmText="Delete"
          danger
          onConfirm={confirmDeleteSheet}
          onCancel={() => setModal(null)}
        />
      )}

      <PrintStyles />
    </div>
  )
}

export default App
