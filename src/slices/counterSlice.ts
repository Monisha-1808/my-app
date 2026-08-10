import {createSlice} from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:"counter",
    //getters
    initialState:{
        count:0,
        age:0
    },
    //setters
    reducers:{
        increment(state){
            state.count++;
        },
        decrement(state){
            state.count--;
        }
    }
})

export const{increment,decrement}=counterSlice.actions;
export default counterSlice.reducer;