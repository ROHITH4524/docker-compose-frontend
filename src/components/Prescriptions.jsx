import React from 'react'

const Prescriptions = () => {
  // Demo prescription data
  const prescriptions = [
    {
      id: 1,
      patientName: 'John Doe',
      doctor: 'Dr. Smith',
      date: '2024-01-15',
      medications: [
        { name: 'Paracetamol', dosage: '500mg', frequency: '3 times daily' },
        { name: 'Amoxicillin', dosage: '250mg', frequency: '2 times daily' }
      ],
      notes: 'Take with food. Complete the full course of antibiotics.'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      doctor: 'Dr. Johnson',
      date: '2024-01-14',
      medications: [
        { name: 'Ibuprofen', dosage: '400mg', frequency: 'As needed for pain' },
        { name: 'Vitamin D', dosage: '1000 IU', frequency: 'Once daily' }
      ],
      notes: 'Continue vitamin D for 3 months. Ibuprofen only when needed.'
    },
    {
      id: 3,
      patientName: 'Mike Wilson',
      doctor: 'Dr. Brown',
      date: '2024-01-13',
      medications: [
        { name: 'Metformin', dosage: '500mg', frequency: '2 times daily' },
        { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' }
      ],
      notes: 'Monitor blood sugar levels. Regular follow-up in 2 weeks.'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Prescriptions</h2>
        <div className="text-sm text-gray-500">
          {prescriptions.length} prescription(s) found
        </div>
      </div>

      <div className="grid gap-6">
        {prescriptions.map((prescription) => (
          <div key={prescription.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {prescription.patientName}
                </h3>
                <p className="text-sm text-gray-600">
                  Prescribed by {prescription.doctor}
                </p>
              </div>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {new Date(prescription.date).toLocaleDateString()}
              </span>
            </div>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Medications:</h4>
              <div className="space-y-2">
                {prescription.medications.map((med, index) => (
                  <div key={index} className="bg-gray-50 p-3 rounded-md">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{med.name}</span>
                      <span className="text-sm text-gray-600">{med.dosage}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{med.frequency}</p>
                  </div>
                ))}
              </div>
            </div>

            {prescription.notes && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <div className="flex">
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      <strong>Notes:</strong> {prescription.notes}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <div className="text-gray-500 text-sm">
          This is demo data. In a real application, prescriptions would be fetched from the backend.
        </div>
      </div>
    </div>
  )
}

export default Prescriptions
