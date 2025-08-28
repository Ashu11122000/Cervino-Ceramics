import { create } from "zustand";
import axios from 'axios';

// Zustand store for media coverage
const MediacovStore = create((set) => ({
  // Initial state
  mediaList: [],      // Will hold the list of media items
  loading: false,     // Tracks if the data is being fetched
  error: null,        // Holds error information if any

  // Function to fetch media data
  fetchMedia: async () => {
    set({ loading: true, error: null }); // Set loading to true before API call

    try {
      // Call the API (replace 'YOUR_API_KEY' with your actual key)
      const mediaResponse = await axios.get(
        'http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/admin/dashboard/all-media-Coverages'
      );

      // Update mediaList with results, and stop loading
      set({ mediaList: mediaResponse.data.data, loading: false });
    } catch (error) {
      console.error("Error fetching media: ", error);

      // Update error and stop loading
      set({
        error: error.message || "Something went wrong",
        loading: false
      });
    }
  }
}));

export default MediacovStore;
