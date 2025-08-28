import { create } from 'zustand';
import axios from 'axios';

// Create a Zustand store
const AchievementStore = create((set) => ({
  // Initial state
  achievements: [], // Array to store fetched achievements
  loading: false,   // Boolean to track loading state
  error: null,      // To capture any fetch error

  // Async function to fetch achievements
  fetchAchi: async () => {
    // Set loading true before API call starts
    set({ loading: true, error: null });

    try {
      // Make GET request to the API endpoint
              const achievementResponse = await axios.get('http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000');


      // Update state with fetched data and turn off loading
      set({
        achievements: achievementResponse.data.data, // Assuming data is the array of achievements
        loading: false,
        error: null
      });
    } catch (error) {
      // Log error and update error state, also stop loading
      console.error("Error fetching achievements:", error);

      set({
        loading: false,
        error: error.message || "Something went wrong"
      });
    }
  }
}));

export default AchievementStore;
