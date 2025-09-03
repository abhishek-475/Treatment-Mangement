import { configureStore } from "@reduxjs/toolkit";
import treatmentsReducer from "./treatmentSlice";

export const store = configureStore({
    reducer: {
        treatments: treatmentsReducer,
    },
});
