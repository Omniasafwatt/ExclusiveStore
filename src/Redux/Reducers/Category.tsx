import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosinstance from "../../lib/axios/axiosinstance";

export const getCategories = createAsyncThunk(
    "category/getCategories",
    async () => {
        const {data} =await axiosinstance.get("/products/categories");
        console.log(data);
        return data;
    }
)
 export  const category = createSlice({
    name:"category",
    initialState:[],
    reducers:{},
    extraReducers:(builder:any) => {
        builder.addCase(getCategories.fulfilled,(state :any,action:any)=>{
            return state = [action.payload];
        })
    }
})

export default category.reducer;