import Storage from '@/storage';
import { LoginResponse } from './type';

import { createAsyncThunk } from '@reduxjs/toolkit';

import { API, setAuthToken } from '@/api/API';
import { API_ROUTES } from '@/api/apiRoutes';

const loginThunk = createAsyncThunk(
    'auth/loginThunk',
    async (payload: any) => {
        const params = {
            username: payload.username,
            password: payload.password,
        };
        const response = await API.post<LoginResponse>(API_ROUTES.LOGIN, params);
        if (response.data.accessToken) {
            setAuthToken(response.data.accessToken);
            Storage.SecureStorage.storeToKeychain(Storage.SecureStorage.KeychainKeys.TOKEN, response.data.accessToken);
            return response.data;
        }
        return null;
    }
);

const authThunks = {
    loginThunk,
}

export default authThunks;