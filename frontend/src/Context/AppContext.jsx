import { createContext, useState, useEffect } from "react";
import { doctors as doctorsApi } from "../utils/api";

const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const currencySymbol = '₹';
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch doctors when component mounts
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const { data } = await doctorsApi.getAll();
        setDoctors(data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const value = {
    doctors,
    loading,
    currencySymbol,
    isAuthenticated,
    setIsAuthenticated,
    userProfile,
    setUserProfile
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export { AppContext };
export default AppContextProvider;