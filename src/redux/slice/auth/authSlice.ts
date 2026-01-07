import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import authThunks from './authThunks';

interface AuthState {
    token: string | null;
    loading: boolean;
}

const initialState: AuthState = {
    token: null,
    loading: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setToken(state, action: PayloadAction<string>) {
            console.log('11111111111 ', action);
            state.token = action.payload;
        },
        logout(state) {
            state.token = null;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(authThunks.loginThunk.pending, state => {
                state.loading = true;
            })
            .addCase(authThunks.loginThunk.fulfilled, (state, action: any) => {
                state.loading = false;
                state.token = action.payload.token;
            })
            .addCase(authThunks.loginThunk.rejected, state => {
                state.loading = false;
            });
    }
});

export const { setToken, logout } = authSlice.actions;
export default authSlice.reducer;
