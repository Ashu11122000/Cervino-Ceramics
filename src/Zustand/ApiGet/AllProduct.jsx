import axios from 'axios'
import { create } from 'zustand'

const AllProduct = create((set) => ({
    products: [],
    loading: false,
    error: null,

    fetchProduct: async () => {
        set({ loading: true })
        try {
            const response = await axios.get("http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/admin/products")
            set({ products: response.data.data, loading: false })
        } catch (error) {
            console.log("Error-", error)
        }
    }
}))
export default AllProduct;