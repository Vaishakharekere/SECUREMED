export function normalizeRecords(rawRecords) {
  return rawRecords.map(item => {
    if (item.format === "json") {
      return {
        id: item.data.id,
        type: item.data.type,
        provider: item.data.provider,
        date: item.data.date,
        encrypted: true
      }
    }

    if (item.format === "xml") {
      const parser = new DOMParser()
      const xml = parser.parseFromString(item.data, "text/xml")

      return {
        id: xml.getElementsByTagName("id")[0].textContent,
        type: xml.getElementsByTagName("type")[0].textContent,
        provider: xml.getElementsByTagName("provider")[0].textContent,
        date: xml.getElementsByTagName("date")[0].textContent,
        encrypted: true
      }
    }

    if (item.format === "csv") {
      const [, row] = item.data.split("\n")
      const [id, type, provider, date] = row.split(",")

      return { id, type, provider, date, encrypted: true }
    }
  })
}
