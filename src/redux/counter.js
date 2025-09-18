import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    value : 0,
};

const counterSlice = createSlice({
    name:'Counter',
    initialState,
    reducers:{
        increment: (state) => {
            state.value += 1;
        },

        decrement:(state) => {
            state.value -=1;
        },

        reset : (state) => {
            state.value = 0;
        },

        incrementbyAmount : (state,action) =>{
            state.value += action.payload;
        },

        decrementbyAmount:(state,action)=>{
            state.value -= action.payload;
        },
    }
});
// Export Action
export const{ increment,decrement,reset,incrementbyAmount,decrementbyAmount}=counterSlice.actions;
//Export Reducer
export default counterSlice.reducer;