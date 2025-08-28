// Importing the `create` function from 'zustand' to create a custom store
import { create } from 'zustand'

// Importing `axios` for making HTTP requests 
import axios from 'axios' // ✅ Fix: add quotes around axios

// Creating the store named `BlogStore` using Zustand
const BlogStore = create((set) => ({  // `set` is used to update the store's state
    // Initial state: an empty array to hold blogs
    blog: [],

    // Boolean flag to show loading status
    loading: false,

    // To capture and store any error that occurs during fetching
    error: null,

    // Asynchronous function to fetch blogs from the API
    fetchBlog: async () => {
        // Set loading to true before making the API call
        set({ loading: true });

        try {
            // Make a GET request to the API endpoint
            const blogResponse = await axios.get('http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/blogs');
            
            // On success, update `blog` with the received data and turn off loading
            set({ blog: blogResponse.data, loading: false });
        } catch (error) {
            // Log the error to the console
            console.log("Error-", error);
            
            // Optionally, you could set an error state here
            set({ error: error.message, loading: false }); // 🔧 Optional but useful
        }
    }
}));

// Export the store to use it in your components
export default BlogStore;
