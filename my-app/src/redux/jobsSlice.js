import { createSlice } from "@reduxjs/toolkit";



const initialState ={
    jobs:[
       { id:1,title:"Frontend developer",location:"remote"},
        { id:1,title:"Backend developer",location:"Hyderbad"},
         { id:1,title:"Automation Test Engineer",location:"Hyderbad"},
          { id:1,title:"Aws Devops",location:"Hyderbad"},
    ]
};

const jobsSlice=createSlice({
    name:'jobs',
    initialState ,
    reducers:{}

});

export default jobsSlice.reducer;