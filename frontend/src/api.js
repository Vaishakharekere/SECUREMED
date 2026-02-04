export const fetchRecords = async () => {
  const res = await fetch("http://localhost:5000/api/records", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  })

  if (!res.ok) throw new Error("Locked")

  return res.json()
}

export const triggerEmergency = async () => {
  await fetch("http://localhost:5000/api/consent/emergency", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  })
}
