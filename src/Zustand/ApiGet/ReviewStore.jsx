import { create } from 'zustand';       // Importing Zustand's `create` function to create the store
import axios from 'axios';              // Correct import for axios (no curly braces needed)

// Creating a Zustand store for managing review-related state and logic
const ReviewStore = create((set) => ({
    // 🔸 Initial state
    reviewUser: [],        // Stores the list of user reviews
    loading: false,        // Indicates whether the API call is in progress
    error: null,           // Stores any error message from API call

    // 🔸 Async function to fetch reviews from backend API
    fetchReviews: async () => {
        set({ loading: true });  // Set loading to true before starting the API call
        try {
            // Making GET request to the reviews endpoint
            const responseReviews = await axios.get(
                'http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/admin/review'
            );

            //  On success: save response data in `reviewUser` and set loading to false
            set({ reviewUser: responseReviews.data.data, loading: false });
        } catch (error) {
            //  On error: set error message and stop loading
            set({ error: error.message, loading: false });
        }
    },
}));

// Exporting the store so it can be used in components
export default ReviewStore;
