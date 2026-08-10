import { configureStore } from "@reduxjs/toolkit";
import MovieAppReducer  from "./MovieAppSlice";
 
  export const store=configureStore({
    reducer:{
      AppMovie:MovieAppReducer,
    }
  })