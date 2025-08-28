// Import the `create` function from Zustand to create a state store
import { create } from 'zustand'

// Import axios to perform HTTP requests
import axios from 'axios'

// Create a Zustand store called BrochureStore
const BrochureStore = create((set) => ({

    // Initial state: an empty array to hold the brochure data
    brochureList: [],

    // Loading flag to indicate whether the data is being fetched
    loading: false,

    // Error state to store any errors encountered during fetch
    error: null,

    // Action (function) to fetch brochure data from the API
    fetchBrochure: async () => {
        // Set loading to true before starting the fetch
        set({ loading: true })

        try {
            // Make a GET request to the backend API
            const BrochureList = await axios.get(
                'http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/admin/brochures'
            );

            // Update the store with the fetched data and set loading to false
            set({
                brochureList: BrochureList.data.data,
                loading: false
            });
        } catch (error) {
            // Log the error in the console
            console.log("Error - ", error);

            // Optional: update the error state and stop loading
            set({
                error: error.message,
                loading: false
            });
        }
    }

}));

// Export the store so you can use it in your components
export default BrochureStore;
