import { createSlice } from "@reduxjs/toolkit";

const cardSlice = createSlice({
    name :'card',

    initialState:{
        value:[]
    },
     reducers:{
        setCardData: (state, action) =>{
            state.value = action.payload
            console.log(state.value,"хранилище")
        }
    }
});
export const {setCardData}=cardSlice.actions;

export default cardSlice.reducer;