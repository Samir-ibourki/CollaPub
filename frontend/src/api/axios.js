import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import Constants from "expo-constants";
import { useAuthStore } from "@/store/useAuthStore";

function resolveApiUrl() {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  const hostUri =
    Constants.expoConfig?.hostUri ??
    Constants.manifest2?.extra?.expoGo?.debuggerHost;
  const host = hostUri ? hostUri.split(":")[0] : null;
  if (host) {
    return `http://${host}:3030/api`;
  }
  return "http://localhost:3030/api";
}

export const api = axios.create({
  baseURL: resolveApiUrl(),
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  try {
    let token = useAuthStore.getState().token;
    if (!token) {
      const authStorage = await AsyncStorage.getItem("auth-storage");
      if (authStorage) {
        const { state } = JSON.parse(authStorage);
        token = state?.token;
      }
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    console.error("Error reading auth token:", error);
  }

  return config;
});
