import { create } from 'zustand'
import axios from 'axios'

const BrandStore = create((set) =>({
    brandList: [],
    loading: false,
    error: null,


    fetchBrands: async()=>{
        set({loading:true});
        try {
            const brandResponse = await axios.get('http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/admin/dashboard/viewBrands')
            set({brandList: brandResponse.data.data , loading:false})
        } catch (error) {
            console.log("Error-", error)
        }
    }

  }))

  export default BrandStore