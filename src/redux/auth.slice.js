// features/auth/authSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { apiRequest } from "../helpers/axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5173/api";

// Async thunk for login
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (credentials, { rejectWithValue }) => {
        try {
            //   const response = await axios.post(`${API_BASE_URL}/auth/login`, credentials);
            const response = await apiRequest('/auth/login', "POST", { data: credentials })
            return response.data; // expected: { user, token }
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: error.message });
        }
    }
);



const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        token: null,
        isLoggedIn: false,
    },
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isLoggedIn = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isLoggedIn = true;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoggedIn = false;
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
