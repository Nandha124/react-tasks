import React, { useState } from 'react'

const App = () => {
  const [showPopup, setShowPopup] = useState(false)
  const [segmentName, setSegmentName] = useState('')
  const [selectedSchemas, setSelectedSchemas] = useState([])
  const [currentSchema, setCurrentSchema] = useState('')

  const schemaOptions = [
    { label: 'First Name', value: 'first_name', type: 'user' },
    { label: 'Last Name', value: 'last_name', type: 'user' },
    { label: 'Gender', value: 'gender', type: 'user' },
    { label: 'Age', value: 'age', type: 'user' },
    { label: 'Account Name', value: 'account_name', type: 'group' },
    { label: 'City', value: 'city', type: 'user' },
    { label: 'State', value: 'state', type: 'user' }
  ]

  const getAvailableOptions = () => {
    const selectedValues = selectedSchemas.map(schema => schema.value)
    return schemaOptions.filter(option => !selectedValues.includes(option.value))
  }

  const handleAddSchema = () => {
    if (currentSchema) {
      const selectedOption = schemaOptions.find(option => option.value === currentSchema)
      if (selectedOption) {
        setSelectedSchemas([...selectedSchemas, selectedOption])
        setCurrentSchema('')
      }
    }
  }

  const handleSchemaChange = (index, newValue) => {
    const updatedSchemas = [...selectedSchemas]
    updatedSchemas[index] = schemaOptions.find(option => option.value === newValue)
    setSelectedSchemas(updatedSchemas)
  }

  const handleRemoveSchema = (index) => {
    const updatedSchemas = selectedSchemas.filter((_, i) => i !== index)
    setSelectedSchemas(updatedSchemas)
  }

  const handleSaveSegment = async () => {
    if (!segmentName.trim()) {
      alert('Please enter a segment name')
      return
    }

    const scheme = selectedSchemas.map(schema => ({
      [schema.value]: schema.label.replace(' ', '_')
    }))

    const data = {
      segment_name: segmentName,
      scheme: scheme
    }

    try {
      const response = await fetch('https://webhook.site/ce659adb-91f9-4a2d-8209-9d4cd4ec97d5', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      if (response.ok) {
        alert('Segment saved successfully!')
        console.log('Segment Sent:', data)
        setShowPopup(false)
        setSegmentName('')
        setSelectedSchemas([])
      } else {
        alert('Failed to save segment. Please try again.')
      }
    } catch (error) {
      console.error('Error saving segment:', error)
      alert('An error occurred while saving the segment.')
    }
  }

  const handleBackArrowClick = () => {
    setShowPopup(false)
    setSegmentName('')
    setSelectedSchemas([])
  }

  return (
  <div className="min-h-screen bg-black/20 p-8">

  <div className="max-w-4xl mx-auto   h-500px">
   <div className="bg-teal-600  text-white px-6 py-3 rounded-t-lg flex items-center space-x-2">
        
              <button 
                onClick={handleBackArrowClick}
                className="flex items-center justify-center w-6 h-6 text-white hover:bg-teal-700 rounded transition duration-200"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5" 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </button>
              <h2 className="text-lg font-semibold">View Segment</h2>
            </div>
            <button 
            onClick={() => setShowPopup(true)}
            className='bg-black/20 border-3 border-white  text-white p-2 w-50'>
                Save Segment
              </button>
              
  </div>

      {showPopup && (
        <div className="fixed inset-0 bg-amber-50 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">

            <div className="bg-teal-600 text-white px-6 py-3 rounded-t-lg flex items-center space-x-2">
        
              <button 
                onClick={handleBackArrowClick}
                className="flex items-center justify-center w-6 h-6 text-white hover:bg-teal-700 rounded transition duration-200"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5" 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </button>
              <h2 className="text-lg font-semibold">Saving Segment</h2>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter the Name of the Segment
                </label>
                <input
                  type="text"
                  value={segmentName}
                  onChange={(e) => setSegmentName(e.target.value)}
                  placeholder="Name of the segment"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <p className="text-sm text-gray-600">
                To save your segment, you need to add the schemas to build the query
              </p>
              <div className="flex items-center text-sm space-x-6">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full"></span>
                  <span>User Traits</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 bg-pink-500 rounded-full"></span>
                  <span>Group Traits</span>
                </div>
              </div>

      
              <div className="border border-gray-300 rounded-lg p-4 space-y-3">
                {selectedSchemas.length > 0 ? (
                  selectedSchemas.map((schema, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span
                        className={`w-3 h-3 rounded-full ${
                          schema.type === 'user' ? 'bg-green-500' : 'bg-pink-500'
                        }`}
                      ></span>
                      <select
                        value={schema.value}
                        onChange={(e) => handleSchemaChange(index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
                      >
                        <option value={schema.value}>{schema.label}</option>
                        {getAvailableOptions().map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => handleRemoveSchema(index)}
                        className="text-gray-400 hover:text-red-600 font-semibold text-lg"
                      >
                        −
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No schemas added yet</p>
                )}
              </div>

      
              <div className="flex items-center space-x-3">
                <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
                <select
                  value={currentSchema}
                  onChange={(e) => setCurrentSchema(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="">Add schema to segment</option>
                  {getAvailableOptions().map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleAddSchema}
                  className="text-teal-600 hover:text-teal-800 font-medium underline"
                >
                  + Add new schema
                </button>
              </div>
            </div>


            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex justify-end space-x-3 rounded-b-lg">
              <button
                onClick={handleBackArrowClick}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSegment}
                className="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
              >
                Save the Segment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App