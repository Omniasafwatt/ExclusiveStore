import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosinstance from "../../lib/axios/axiosinstance";

export const getProducts = createAsyncThunk(
    "Products/getProducts",
    async () => {
        const {data} = await axiosinstance.get("/products");
        console.log(data);
        return data;
    }
)
export const getProduct = createAsyncThunk(
    "Products/getProduct",
    async (id:any) => {
        try {
            const {data} = await axiosinstance.get(`/products/${id}`);
            return data;
          } catch (error) {
            console.error(error);
          }
    }
)


export const Products=createSlice({
    name:"Products",
    initialState:[],
    reducers:{},
    extraReducers:(builder:any)=>{
        builder
        .addCase(getProducts.fulfilled,(state:any,action:any)=>{
            return state = [action.payload]
        })
        .addCase(getProduct.fulfilled,(state:any,action:any)=>{
            return state = [action.payload]
        })
    }
})
export default Products.reducer;