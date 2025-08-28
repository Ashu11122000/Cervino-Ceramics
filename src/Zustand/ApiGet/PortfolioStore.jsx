// Importing the `create` function from Zustand to create a global state store
import { create } from 'zustand';

// Importing Axios for making HTTP requests
import axios from 'axios';

// Creating the Zustand store named `PortfolioStore`
const PortfolioStore = create((set) => ({ // `set` is a function to update the state

    // Initial state: portfolioList is an empty array to hold portfolio items
    portfolioList: [],

    // Loading flag to indicate data fetching in progress
    loading: false,

    // Error field to capture and store any error messages from the API
    error: null,

    // Asynchronous function to fetch portfolio data from the backend API
    fetchPortfolio: async () => {
        // Set loading to true before the API call begins
        set({ loading: true });

        try {
            // Make a GET request to the backend API to get portfolio data
            const PortfolioResponse = await axios.get(
                'http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/admin/dashboard/all-portfolios'
            );

            // On success, store the data in `portfolioList` and turn off loading
            set({
                portfolioList: PortfolioResponse.data.data,
                loading: false,
            });
        } catch (error) {
            // If there's an error during the fetch, log it to the console
            console.log("Error:- ", error);

            // (Optional but recommended) Set error message and stop loading
            set({
                error: error.message || "Something went wrong",
                loading: false,
            });
        }
    }
}));

// Exporting the store so it can be used inside React components
export default PortfolioStore;
