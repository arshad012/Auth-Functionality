
import { createSlice } from '@reduxjs/toolkit'

const loginLogoutSLice = createSlice({
    name: 'login-logout',
    initialState: {
        isAuthenticated: false
    },
    reducers: {
        authenticate: (state, action) => {
            state.isAuthenticated = true;
        },
        not_authenticate: (state, action) => {
            state.isAuthenticated = false;
        }
    }
})

export const {authenticate, not_authenticate} = loginLogoutSLice.actions;
export default loginLogoutSLice.reducer;