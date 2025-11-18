/* eslint-disable no-unused-vars */
import axios, { AxiosResponse } from 'axios';
import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
  useEffect,
  useState
} from 'react';

import * as authHelper from '../_helpers';
import { type AuthModel, type UserModel } from '@/auth';

const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:4000';
export const LOGIN_URL = `${API_URL}/v1/auth/login`;
export const REGISTER_URL = `${API_URL}/v1/auth/register`;
export const FORGOT_PASSWORD_URL = `${API_URL}/v1/auth/forgot-password`;
export const RESET_PASSWORD_URL = `${API_URL}/v1/auth/reset-password`;
export const GET_USER_URL = `${API_URL}/v1/auth/user`;

interface AuthContextProps {
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  auth: AuthModel | undefined;
  saveAuth: (auth: AuthModel | undefined) => void;
  currentUser: UserModel | undefined;
  setCurrentUser: Dispatch<SetStateAction<UserModel | undefined>>;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle?: () => Promise<void>;
  loginWithFacebook?: () => Promise<void>;
  loginWithGithub?: () => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  requestPasswordResetLink: (email: string) => Promise<void>;
  changePassword: (
    email: string,
    token: string,
    password: string,
    password_confirmation: string
  ) => Promise<void>;
  getUser: () => Promise<AxiosResponse<any>>;
  logout: () => void;
  verify: () => Promise<void>;
}

const AuthContext = createContext<AuthContextProps | null>(null);

const AuthProvider = ({ children }: PropsWithChildren) => {
  const [loading, setLoading] = useState(true);
  const [auth, setAuth] = useState<AuthModel | undefined>(authHelper.getAuth());
  const [currentUser, setCurrentUser] = useState<UserModel | undefined>();

  const verify = async () => {
    if (auth) {
      try {
        const { data: user } = await getUser();
        setCurrentUser(user);
      } catch {
        saveAuth(undefined);
        setCurrentUser(undefined);
      }
    }
  };

  const saveAuth = (auth: AuthModel | undefined) => {
    setAuth(auth);
    if (auth) {
      authHelper.setAuth(auth);
    } else {
      authHelper.removeAuth();
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await axios.post(LOGIN_URL, {
        email,
        password
      });

      // Handle API response format: { success: true, data: { token, user } }
      if (response.data?.success && response.data?.data) {
        const { token, user: userData } = response.data.data;

        // Map token to AuthModel format
        const auth: AuthModel = {
          access_token: token,
          api_token: token
        };
        saveAuth(auth);

        // Map user data to UserModel format
        // Note: API returns string ID (MongoDB ObjectId) but UserModel expects number
        // Using type assertion to handle the mismatch - consider updating UserModel interface
        const user: UserModel = {
          id: (userData.id as any), // API returns string, but UserModel expects number
          username: userData.name || email,
          password: undefined,
          email: userData.email || email,
          first_name: userData.name?.split(' ')[0] || userData.name || '',
          last_name: userData.name?.split(' ').slice(1).join(' ') || '',
          fullname: userData.name,
          roles: undefined // API returns role as string, not number array
        };
        setCurrentUser(user);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (error: any) {
      saveAuth(undefined);
      const errorMessage = error?.response?.data?.message || error?.message || 'Login failed';
      throw new Error(errorMessage);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    try {
      const response = await axios.post(REGISTER_URL, {
        name,
        email,
        password
      });

      // Handle API response format: { success: true, data: { token, user } }
      if (response.data?.success && response.data?.data) {
        const { token, user: userData } = response.data.data;

        // Map token to AuthModel format
        const auth: AuthModel = {
          access_token: token,
          api_token: token
        };
        saveAuth(auth);

        // Map user data to UserModel format
        // Note: API returns string ID (MongoDB ObjectId) but UserModel expects number
        // Using type assertion to handle the mismatch - consider updating UserModel interface
        const user: UserModel = {
          id: (userData.id as any), // API returns string, but UserModel expects number
          username: userData.name || email,
          password: undefined,
          email: email,
          first_name: userData.name?.split(' ')[0] || userData.name || '',
          last_name: userData.name?.split(' ').slice(1).join(' ') || '',
          fullname: userData.name,
          roles: undefined // API returns role as string, not number array
        };
        setCurrentUser(user);
      } else {
        throw new Error('Invalid response format from server');
      }
    } catch (error: any) {
      saveAuth(undefined);
      const errorMessage = error?.response?.data?.message || error?.message || 'Registration failed';
      throw new Error(errorMessage);
    }
  };

  const requestPasswordResetLink = async (email: string) => {
    await axios.post(FORGOT_PASSWORD_URL, {
      email
    });
  };

  const changePassword = async (
    email: string,
    token: string,
    password: string,
    password_confirmation: string
  ) => {
    await axios.post(RESET_PASSWORD_URL, {
      email,
      token,
      password,
      password_confirmation
    });
  };

  const getUser = async () => {
    return await axios.get<UserModel>(GET_USER_URL);
  };

  const logout = () => {
    saveAuth(undefined);
    setCurrentUser(undefined);
  };

  return (
    <AuthContext.Provider
      value={{
        loading,
        setLoading,
        auth,
        saveAuth,
        currentUser,
        setCurrentUser,
        login,
        register,
        requestPasswordResetLink,
        changePassword,
        getUser,
        logout,
        verify
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
