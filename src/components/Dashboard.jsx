import React, { useState, useRef } from 'react'
import PatientRecords from './PatientRecords'
import AddRecord from './AddRecord'
import Prescriptions from './Prescriptions'
import LabReports from './LabReports'

const Dashboard = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('records')
  const [refreshKey, setRefreshKey] = useState(0)
  const patientRecordsRef = useRef(null)

  const tabs = [
    { id: 'records', label: 'Patient Records', component: PatientRecords },
    { id: 'add', label: 'Add New Record', component: AddRecord },
    { id: 'prescriptions', label: 'Prescriptions', component: Prescriptions },
    { id: 'lab', label: 'Lab Reports', component: LabReports },
  ]

  const handlePatientAdded = () => {
    // Trigger refresh of patient records
    setRefreshKey(prev => prev + 1)
    // Switch to records tab to show the new patient
    setActiveTab('records')
  }

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Patient Health Record Management
              </h1>
              <p className="text-gray-600">Manage patient records, prescriptions, and lab reports</p>
            </div>
            <button
              onClick={onLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {ActiveComponent && (
            activeTab === 'records' ? (
              <PatientRecords key={refreshKey} />
            ) : activeTab === 'add' ? (
              <AddRecord onPatientAdded={handlePatientAdded} />
            ) : (
              <ActiveComponent />
            )
          )}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
