import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import  { AppContext} from '../Context/AppContext'

const Doctors = () => {
   
  const {speciality} = useParams()
  const [filterDoc, setFilterDoc] = useState([]) 
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate()
  const {doctors, loading} = useContext(AppContext)


  useEffect(() => {
    if (speciality) {
      const filtered = doctors.filter(doc => 
        doc.speciality.toLowerCase() === speciality.toLowerCase()
      );
      setFilterDoc(filtered);
    } else {
      setFilterDoc(doctors);
    }
  }, [doctors, speciality])


  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className='text-2xl font-semibold text-gray-800 mb-2'>Find Your Doctor</h2>
      <p className='text-gray-600 mb-6'>Browse through our specialist doctors</p>
      
      {loading ? (
        <div className="flex justify-center items-center min-h-[200px]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : (
        <div className='flex flex-col sm:flex-row gap-6'>
          {/* Speciality List - Fixed width sidebar */}
          <div className='w-full sm:w-64 flex-shrink-0'>
            <button 
              className={`w-full mb-4 py-2 px-4 border rounded-lg text-sm font-medium transition-all sm:hidden 
                ${showFilter ? 'bg-primary text-white border-primary' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
              onClick={() => setShowFilter(prev => !prev)}
            >
              {showFilter ? 'Hide Filters' : 'Show Filters'}
            </button>
            
            <div className={`flex flex-col gap-3 text-sm ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
              <h3 className="font-semibold text-gray-700 mb-2">Specialities</h3>
              <button
                onClick={() => navigate('/doctors/General Physician')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'General Physician' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                General Physician
              </button>
              <button
                onClick={() => navigate('/doctors/Gynecologist')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'Gynecologist' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Gynecologist
              </button>
              <button
                onClick={() => navigate('/doctors/Dermatologist')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'Dermatologist' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Dermatologist
              </button>
              <button
                onClick={() => navigate('/doctors/Pediatricians')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'Pediatricians' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Pediatricians
              </button>
              <button
                onClick={() => navigate('/doctors/Neurologist')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'Neurologist' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Neurologist
              </button>
              <button
                onClick={() => navigate('/doctors/Gastroenterologist')}
                className={`text-left px-4 py-2 rounded-lg transition-all ${speciality === 'Gastroenterologist' ? 'bg-primary/10 text-primary border-primary font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Gastroenterologist
              </button>
            </div>
          </div>

          {/* Doctors Grid - Flexible width main content */}
          <div className='flex-grow'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filterDoc.length === 0 ? (
                <div className="col-span-full flex flex-col items-center justify-center py-12">
                  <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M12 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="mt-4 text-gray-500">No doctors found for the selected speciality.</p>
                </div>
              ) : (
                filterDoc.map((item, index) => (
                  <div 
                    key={index}
                    onClick={() => navigate(`/appointment/${item._id}`)}
                    className='bg-white border border-gray-200 rounded-lg overflow-hidden cursor-pointer 
                      hover:shadow-lg transition-all duration-300 hover:border-gray-300'
                  >
                    <div className='relative w-full h-[200px]'>
                      <img 
                        className='w-full h-full object-cover'
                        src={item.image || `/doctor-${item.gender?.toLowerCase() === 'female' ? 'f' : 'm'}${index % 3 + 1}.jpg`} 
                        alt={item.name}
                        onError={(e) => {
                          const gender = item.gender?.toLowerCase() === 'female' ? 'f' : 'm';
                          e.target.src = `/doctor-${gender}${index % 3 + 1}.jpg`;
                        }}
                      />
                      <div className='absolute top-2 right-2'>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                          ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {item.available ? 'Available' : 'Not Available'}
                        </span>
                      </div>
                    </div>
                    <div className='p-4'>
                      <h3 className='text-lg font-semibold text-gray-900 mb-1'>{item.name}</h3>
                      <p className='text-primary-600 font-medium text-sm mb-2'>{item.speciality}</p>
                      <div className='space-y-1 text-sm text-gray-500 mb-3'>
                        <p>{item.degree}</p>
                        <p>{item.experience} years experience</p>
                      </div>
                      <div className='pt-3 border-t border-gray-100'>
                        <p className='flex items-center justify-between'>
                          <span className='text-gray-500 text-sm'>Consultation Fee</span>
                          <span className='text-primary font-semibold text-lg'>₹{Number(item.fees).toLocaleString('en-IN')}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Doctors
