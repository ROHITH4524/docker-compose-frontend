import React from 'react'

const LabReports = () => {
  // Demo lab report data
  const labReports = [
    {
      id: 1,
      patientName: 'John Doe',
      doctor: 'Dr. Smith',
      date: '2024-01-15',
      testType: 'Complete Blood Count (CBC)',
      results: [
        { parameter: 'Hemoglobin', value: '14.2 g/dL', normal: '13.8-17.2 g/dL', status: 'normal' },
        { parameter: 'White Blood Cells', value: '7.5 K/μL', normal: '4.5-11.0 K/μL', status: 'normal' },
        { parameter: 'Platelets', value: '285 K/μL', normal: '150-450 K/μL', status: 'normal' }
      ],
      status: 'completed'
    },
    {
      id: 2,
      patientName: 'Jane Smith',
      doctor: 'Dr. Johnson',
      date: '2024-01-14',
      testType: 'Lipid Panel',
      results: [
        { parameter: 'Total Cholesterol', value: '220 mg/dL', normal: '<200 mg/dL', status: 'high' },
        { parameter: 'HDL Cholesterol', value: '45 mg/dL', normal: '>40 mg/dL', status: 'normal' },
        { parameter: 'LDL Cholesterol', value: '145 mg/dL', normal: '<100 mg/dL', status: 'high' },
        { parameter: 'Triglycerides', value: '180 mg/dL', normal: '<150 mg/dL', status: 'high' }
      ],
      status: 'completed'
    },
    {
      id: 3,
      patientName: 'Mike Wilson',
      doctor: 'Dr. Brown',
      date: '2024-01-13',
      testType: 'Blood Glucose',
      results: [
        { parameter: 'Fasting Glucose', value: '95 mg/dL', normal: '70-100 mg/dL', status: 'normal' },
        { parameter: 'HbA1c', value: '5.8%', normal: '<5.7%', status: 'borderline' }
      ],
      status: 'completed'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'bg-green-100 text-green-800'
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'low':
        return 'bg-yellow-100 text-yellow-800'
      case 'borderline':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Lab Reports</h2>
        <div className="text-sm text-gray-500">
          {labReports.length} report(s) found
        </div>
      </div>

      <div className="grid gap-6">
        {labReports.map((report) => (
          <div key={report.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {report.patientName}
                </h3>
                <p className="text-sm text-gray-600">
                  Ordered by {report.doctor}
                </p>
                <p className="text-sm text-gray-600">
                  Test: {report.testType}
                </p>
              </div>
              <div className="text-right">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded block mb-2">
                  {new Date(report.date).toLocaleDateString()}
                </span>
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded ${getStatusColor(report.status)}`}>
                  {report.status}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Parameter
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Result
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Normal Range
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {report.results.map((result, index) => (
                    <tr key={index}>
                      <td className="px-4 py-2 whitespace-nowrap text-sm font-medium text-gray-900">
                        {result.parameter}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                        {result.value}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                        {result.normal}
                      </td>
                      <td className="px-4 py-2 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(result.status)}`}>
                          {result.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <div className="text-gray-500 text-sm">
          This is demo data. In a real application, lab reports would be fetched from the backend.
        </div>
      </div>
    </div>
  )
}

export default LabReports
