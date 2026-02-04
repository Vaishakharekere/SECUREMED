export const rawRecords = [
  {
    format: "json",
    data: {
      id: "rec-1",
      type: "Blood Test",
      provider: "City Hospital",
      date: "2024-10-12"
    }
  },
  {
    format: "xml",
    data: `
      <record>
        <id>rec-2</id>
        <type>X-Ray</type>
        <provider>Metro Diagnostics</provider>
        <date>2023-08-21</date>
      </record>
    `
  },
  {
    format: "csv",
    data: "id,type,provider,date\nrec-3,Prescription,Dr. Rao Clinic,2022-05-04"
  }
]
