import React, { useEffect, useState, useContext } from "react";
import { appointments } from "../utils/api";
import { AppContext } from "../Context/AppContext";

const MyAppointments = () => {
  const [myAppointments, setMyAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const { userProfile } = useContext(AppContext);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const response = userProfile?.role === 'doctor' 
        ? await appointments.getDoctorAppointments()
        : await appointments.getMyAppointments();
      
      setMyAppointments(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      await appointments.cancel(id);
      await loadAppointments(); // Refresh list
      setConfirmId(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  if (loading) {
    return <p className="p-6 text-center">Loading appointments...</p>;
  }

  if (error) {
    return <p className="p-6 text-center text-red-500">{error}</p>;
  }

  if (myAppointments.length === 0) {
    return <p className="p-6 text-center">You have no appointments booked.</p>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">My Appointments</h2>

      {myAppointments.map((appt) => (
        <div
          key={appt._id}
          className="border rounded p-4 mb-4 shadow flex flex-col sm:flex-row justify-between items-start sm:items-center"
        >
          <div className="flex items-start gap-4">
            <img
              src={appt.doctor.image}
              alt={appt.doctor.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div>
              <p className="font-bold">{appt.doctor.name}</p>
              <p className="text-sm text-gray-600">{appt.doctor.speciality}</p>
              <p className="text-gray-800">Fee: ₹{appt.fees}</p>
              {userProfile?.role === 'doctor' && (
                <>
                  <p className="mt-2 font-semibold">Patient: {appt.patient.name}</p>
                  <p>Phone: {appt.patient.phone}</p>
                </>
              )}
              <p>Reason: {appt.reason || 'Not specified'}</p>
              <p className="mt-2">
                {appt.date} | {appt.slot}
              </p>
              <p className="text-sm mt-1 font-medium" style={{
                color: appt.status === 'completed' ? 'green' 
                     : appt.status === 'cancelled' ? 'red'
                     : 'orange'
              }}>
                Status: {appt.status.charAt(0).toUpperCase() + appt.status.slice(1)}
              </p>
            </div>
          </div>

          {appt.status === 'booked' && (
            <>
              {confirmId === appt._id ? (
                <div className="flex flex-col items-center space-y-2 mt-4 sm:mt-0">
                  <p className="font-bold text-red-600 text-sm">
                    Are you sure you want to cancel?
                  </p>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => cancelAppointment(appt._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                    >
                      Yes
                    </button>
                    <button
                      onClick={() => setConfirmId(null)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-3 py-1 rounded text-sm"
                    >
                      No
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmId(appt._id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded mt-4 sm:mt-0"
                >
                  Cancel
                </button>
              )}

              {userProfile?.role === 'doctor' && (
                <button
                  onClick={async () => {
                    try {
                      await appointments.complete(appt._id);
                      await loadAppointments();
                    } catch (err) {
                      setError(err.response?.data?.message || 'Failed to mark as completed');
                    }
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded mt-2 sm:mt-0 sm:ml-2"
                >
                  Mark Complete
                </button>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyAppointments;
