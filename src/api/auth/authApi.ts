
import Storage from "@/storage";
import { API, setAuthToken } from "../API";
import { API_ROUTES } from "../apiRoutes";
import { LoginResponse } from "../../redux/slice/auth/type";

// Login API Call
// export const loginUser = async (username: string, password: string) => {
//     try {
//         const response = await API.post<LoginResponse>(API_ROUTES.LOGIN, { username, password });
//         if (response.data.accessToken) {
//             setAuthToken(response.data.accessToken);
//             Storage.SecureStorage.storeToKeychain(Storage.SecureStorage.KeychainKeys.TOKEN, response.data.accessToken);
//             return response.data;
//         }
//     } catch (error: any) {
//         const message = error?.response?.data || error?.message || 'Unknown error';
//         console.error('Login error: ', message);
//         return message;
//     }
// };

// export const getUserProfile = async () => {
//     try {
//         const response = await API.get<LoginResponse>(API_ROUTES.PROFILE);
//         return response?.data;
//     } catch (error: any) {
//         const message = error?.response?.data || error?.message || 'Unknown error';
//         console.error('profile error: ', message);
//         return message;
//     }
// };
