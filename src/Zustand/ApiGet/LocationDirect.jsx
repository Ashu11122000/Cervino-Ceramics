import { create } from 'zustand';
import axios from 'axios';

const LocationDirect = create((set) => ({
  // Initial state
  locationDirectList: [],   // Corrected the typo from `loactionDirectList`
  loading: false,
  error: null,

  // Async function to fetch data
  fetchLocationDirect: async () => {
    set({ loading: true }); // Set loading to true before starting the API call

    try {
      // Perform the API request
      const response = await axios.get('http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/location-directory');

      // Update the state with data and stop loading
      set({
        locationDirectList: response.data.data, // Corrected to use the response variable
        loading: false,
        error: null,
      });
    } catch (error) {
      console.error("Error:- ", error);

      // Set error and stop loading
      set({
        error: error.message || 'Something went wrong',
        loading: false,
      });
    }
  }
}));

export default LocationDirect;
