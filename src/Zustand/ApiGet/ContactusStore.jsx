// Import the `create` function from Zustand for state management
import { create } from 'zustand'

// Import axios to handle HTTP requests
import axios from 'axios'

// Create a Zustand store for Contact Us data
const ContactusStore = create((set) => ({
    // Initial state
    contactusList: [],       // Stores list of contact us entries
    loading: false,          // Tracks loading state
    error: null,             // Stores any error that occurs

    // Action to fetch the contact us data
    contactusFetch: async () => {
        // Set loading to true when fetch starts
        set({ loading: true });

        try {
            // Await the response from the API call
            const contactusResponse = await axios.get("http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/admin/location");

            // Update the store with fetched data and set loading to false
            set({
                contactusList: contactusResponse.data.data,
                loading: false,
                error: null
            });
        } catch (error) {
            // Log the error to the console
            console.log("Error:- ", error);

            // Update the store with error and stop loading
            set({
                error: error.message,
                loading: false
            });
        }
    }
}));

// Correct export of the store instance
export default ContactusStore;
