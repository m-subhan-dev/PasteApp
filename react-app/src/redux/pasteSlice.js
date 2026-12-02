import{createSlice} from '@reduxjs/toolkit'
import  toast  from 'react-hot-toast'
const initialState = {
    paste:localStorage.getItem('paste') ? JSON.parse(localStorage.getItem('paste')) : []
}
export const pasteSlice = createSlice({
    name:'paste',
    initialState,
    reducers:{
        addPaste:(state,action)=>{
            const paste=action.payload;
            state.paste.push(paste);
            localStorage.setItem('paste',JSON.stringify(state.paste));
            toast.success("Paste Created successfully")

        },
       removePaste: (state, action) => {
  const pasteId = action.payload
  const index = state.paste.findIndex(
    (item) => String(item._id || item.id) === String(pasteId)
  )

  if (index >= 0) {
    state.paste.splice(index, 1)
    localStorage.setItem('paste', JSON.stringify(state.paste))
  }
},
        updatePaste:(state,action)=>{
            const paste=action.payload;
            const index=state.paste.findIndex((p)=>p._id===paste._id);
            if(index>=0){
                state.paste[index]=paste;
                localStorage.setItem('paste',JSON.stringify(state.paste));
                toast.success("Paste Updated successfully")
            }

        },
        resetPaste:(state,action)=>{
            state.paste=[];
            localStorage.removeItem('paste');
            toast.success("All Pastes Deleted successfully")

        },
    },
})
export const {addPaste,removePaste,updatePaste,resetPaste} = pasteSlice.actions
export default pasteSlice.reducer