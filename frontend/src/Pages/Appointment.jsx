import React, { useContext, useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../Context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../Components/RelatedDoctors'
import { appointments, doctors } from '../utils/api'

const Appointment = () => {
  const { docId } = useParams()
  const navigate = useNavigate()
  const { currencySymbol } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [patientName, setPatientName] = useState('')
  const [age, setAge] = useState('')
  const [medicalIssue, setMedicalIssue] = useState('')
  const [problems, setProblems] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [slotsLoading, setSlotsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDoctorInfo = async () => {
      setLoading(true)
      setError('')
      try {
        const { data } = await doctors.getOne(docId)
        setDocInfo(data)
      } catch (error) {
        console.error('Error fetching doctor info:', error)
        setDocInfo(null)
        setError('Failed to load doctor information. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    
    fetchDoctorInfo()
  }, [docId])

  const fetchDoctorSlots = useCallback(async (date) => {
    try {
      console.log('Fetching slots for date:', date)
      const { data } = await doctors.getSlots(docId, date)
      console.log('API Response:', data)
      return data.slots || []
    } catch (error) {
      console.error('Error fetching slots:', error)
      return []
    }
  }, [docId])

  useEffect(() => {
    if (!docInfo) return
    
    const slots = []
    const today = new Date()
    
    // Fetch slots for next 7 days
    const fetchAllSlots = async () => {
      setSlotsLoading(true)
      setError('')
      try {
        for (let i = 0; i < 7; i++) {
          const currentDate = new Date(today)
          currentDate.setDate(today.getDate() + i)
          const formattedDate = currentDate.toISOString().split('T')[0]
          
          const availableSlots = await fetchDoctorSlots(formattedDate)
          console.log(`Slots for ${formattedDate}:`, availableSlots) // Debug log
          const timeSlots = availableSlots.map(slot => ({
            datetime: currentDate,
            time: slot
          }))
          
          slots.push(timeSlots)
        }
        setDocSlots(slots)
      } catch (err) {
        console.error('Error fetching slots:', err)
        setError('Failed to load available slots. Please try again.')
      } finally {
        setSlotsLoading(false)
      }
    }
    
    fetchAllSlots()
  }, [docInfo, fetchDoctorSlots])

  const bookAppointment = async () => {
    try {
      if (!patientName || !age || !medicalIssue || !problems) {
        alert('Please fill in all patient details before booking.')
        return
      }
      if (!slotTime) {
        alert('Please select a time slot before booking.')
        return
      }

      const selectedDate = docSlots[slotIndex][0].datetime
      const formattedDate = selectedDate.toISOString().split('T')[0] // "YYYY-MM-DD"

      const appointmentData = {
        doctorId: docId,
        date: formattedDate,
        slot: slotTime,
        reason: `${medicalIssue} - ${problems}`
      }

      await appointments.book(appointmentData)
      
      setSuccessMessage('✅ Appointment booked successfully!')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      
      // Reset form
      setPatientName('')
      setAge('')
      setMedicalIssue('')
      setProblems('')

      // Redirect to appointments page
      navigate('/my-appointments')
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to book appointment. Please try again.')
    }
  }

  if (loading) {
    return <p className="p-6 text-center">Loading doctor information...</p>
  }

  if (error) {
    return <p className="p-6 text-center text-red-500">{error}</p>
  }

  if (!docInfo) {
    return <p className="p-6 text-center">Doctor not found.</p>
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4">
        <div>
          <img
            className="bg-purple-50 w-full sm:max-w-72 rounded-lg"
            src={docInfo.image}
            alt={docInfo.name}
          />
        </div>
        <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
          <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
            {docInfo.name}
            <img className="w-5" src={assets.verified_icon} alt="Verified" />
          </p>
          <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
            <p>
              {docInfo.degree} - {docInfo.speciality}
            </p>
            <button className="py-0.5 px-2 border text-xs rounded-full">{docInfo.experience}</button>
          </div>
          <div>
            <p className="flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
              About <img src={assets.info_icon} alt="Info" />
            </p>
            <p className="text-sm text-gray-500 max-w-[700px] mt-1">{docInfo.about}</p>
          </div>
          <p className="text-gray-500 font-medium mt-4">
            Appointment fee:
            <span className="text-gray-600"> {currencySymbol}{Number(docInfo.fees).toLocaleString('en-IN')}</span>
          </p>
        </div>
      </div>

      <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
        <p>Booking slots</p>
        {slotsLoading ? (
          <div className="flex justify-center items-center h-20">
            <p>Loading available slots...</p>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-20">
            <p className="text-red-500">{error}</p>
          </div>
        ) : docSlots.length === 0 ? (
          <div className="flex justify-center items-center h-20">
            <p>No available slots found</p>
          </div>
        ) : (
          <>
            <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
              {docSlots.map((daySlots, index) => (
                <div
                  key={index}
                  onClick={() => setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'
                  }`}
                >
                  <p>{daySlots[0] && daysOfWeek[daySlots[0].datetime.getDay()]}</p>
                  <p>{daySlots[0] && daySlots[0].datetime.getDate()}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
              {docSlots[slotIndex]?.length === 0 ? (
                <p className="text-gray-500">No available slots for this date</p>
              ) : (
                docSlots[slotIndex]?.map((slot, i) => (
                  <p
                    key={i}
                    onClick={() => setSlotTime(slot.time)}
                    className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                      slot.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'
                    }`}
                  >
                    {slot.time}
                  </p>
                ))
              )}
            </div>
          </>
        )}

        <div className="mt-6 bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-3">Patient Details</h3>
          <input
            type="text"
            placeholder="Patient Name"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />
          <input
            type="text"
            placeholder="Medical Issue"
            value={medicalIssue}
            onChange={(e) => setMedicalIssue(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />
          <textarea
            placeholder="Problems / Suggestions"
            value={problems}
            onChange={(e) => setProblems(e.target.value)}
            className="w-full border p-2 rounded mb-2"
          />
        </div>

        <button
          onClick={bookAppointment}
          className="bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6"
        >
          Book an appointment
        </button>

        {successMessage && (
          <p className="text-green-600 font-medium mt-2">{successMessage}</p>
        )}
      </div>

      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  )
}

export default Appointment
