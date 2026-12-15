export const getToday = () => {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, "0")
  const day = String(today.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export const getTomorrow = () => {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  const year = tomorrow.getFullYear()
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0")
  const day = String(tomorrow.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

export const formatCallTime = (time) => {
  if (!time) return ""

  const [hours, minutes] = time.split(":")
  const date = new Date()

  date.setHours(Number(hours), Number(minutes))

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  })
}

export const formatDate = (date) => {
  if (!date) return ""

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  })
}

export const isEditable = (date) => date > getToday()

export const getInitialSheets = () => {
  try {
    const savedSheets = localStorage.getItem("setcallSheets")

    if (savedSheets) {
      const parsed = JSON.parse(savedSheets)
      return {
        sheets: Array.isArray(parsed) ? parsed : [],
        error: ""
      }
    }

    const oldData = localStorage.getItem("setcallData")

    if (oldData) {
      const parsed = JSON.parse(oldData)

      if (parsed && parsed.success) {
        return {
          sheets: [{
            ...parsed,
            id: Date.now()
          }],
          error: ""
        }
      }
    }
  } catch (error) {
    console.error("Unable to load call sheets:", error)
    return {
      sheets: [],
      error: "Saved call sheets could not be loaded from this browser."
    }
  }

  return { sheets: [], error: "" }
}

export const getSharedSheet = () => {
  try {
    const hash = window.location.hash

    if (hash.startsWith("#sheet=")) {
      const data = JSON.parse(decodeURIComponent(hash.slice(7)))

      if (data && data.success === true) {
        return data
      }
    }
  } catch (error) {
    console.error("Unable to load shared call sheet:", error)
  }

  return null
}
