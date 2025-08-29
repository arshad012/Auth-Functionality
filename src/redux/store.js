
import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slice'

export const Store = configureStore({
    reducer: {
        loginReducer: authReducer
    }
})