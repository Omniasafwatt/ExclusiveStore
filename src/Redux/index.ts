import { configureStore } from "@reduxjs/toolkit";
import Category from "./Reducers/Category";
import Products from "./Reducers/Products";

 export const store = configureStore({
    reducer: {
        cate:Category,
        products:Products
    }
})