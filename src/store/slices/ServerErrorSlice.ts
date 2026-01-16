import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ServerError, SerializedError } from '../../types/errors';


type ServerErrorSliceProps = {
  id: number;
  error: ServerError | SerializedError;
};

const savedErrors = localStorage.getItem("ServerErrors");

const initialState: { errors: ServerErrorSliceProps[] } = {
  errors: savedErrors ? JSON.parse(savedErrors) : [],
};

export const ServerErrorSlice = createSlice({
  name: 'ServerErrors',
  initialState,
  reducers: {
    addError(state, action: PayloadAction<ServerErrorSliceProps>) {
      console.log('Slice')
      state.errors.push(action.payload);
      localStorage.setItem("ServerErrors", JSON.stringify(state.errors));
    },
    removeError(state, action: PayloadAction<number>) {
       state.errors = state.errors.filter((error) => error.id !== action.payload);
      localStorage.setItem("ServerErrors", JSON.stringify(state.errors));
    },
    removeAllErrors(state) {
      state.errors = []
      localStorage.removeItem("ServerErrors")
    }
  },
});

export const { addError, removeError, removeAllErrors } = ServerErrorSlice.actions;
