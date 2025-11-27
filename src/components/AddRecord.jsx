import React, { useState } from 'react'
import { patientAPI } from '../services/api'
import toast from 'react-hot-toast'

const AddRecord = ({ onPatientAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    disease: '',
    doctor: '',
    date: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await patientAPI.addPatient(formData)
      
      if (response.success) {
        toast.success('Patient record added successfully!')
        // Reset form
        setFormData({
          name: '',
          age: '',
          gender: '',
          disease: '',
          doctor: '',
          date: ''
        })
        // Notify parent component that a patient was added
        if (onPatientAdded) {
          onPatientAdded()
        }
      } else {
        toast.error(response.message || 'Failed to add patient record')
      }
    } catch (error) {
      toast.error(error.message || 'Failed to add patient record')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Patient Record</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Patient Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="input-field"
                placeholder="Enter patient name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
                Age *
              </label>
              <input
                type="number"
                id="age"
                name="age"
                required
                min="1"
                max="120"
                className="input-field"
                placeholder="Enter age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-2">
                Gender *
              </label>
              <select
                id="gender"
                name="gender"
                required
                className="input-field"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                Date *
              </label>
              <input
                type="date"
                id="date"
                name="date"
                required
                className="input-field"
                value={formData.date}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="disease" className="block text-sm font-medium text-gray-700 mb-2">
              Disease/Condition *
            </label>
            <input
              type="text"
              id="disease"
              name="disease"
              required
              className="input-field"
              placeholder="Enter disease or condition"
              value={formData.disease}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="doctor" className="block text-sm font-medium text-gray-700 mb-2">
              Doctor *
            </label>
            <input
              type="text"
              id="doctor"
              name="doctor"
              required
              className="input-field"
              placeholder="Enter doctor name"
              value={formData.doctor}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => setFormData({
                name: '',
                age: '',
                gender: '',
                disease: '',
                doctor: '',
                date: ''
              })}
              className="btn-secondary"
            >
              Clear
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Adding...
                </div>
              ) : (
                'Add Patient Record'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddRecord
