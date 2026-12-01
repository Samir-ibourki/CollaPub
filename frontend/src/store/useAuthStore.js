import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useAuthStore = create(
    persist(
        (set) => ({
            user:null,
            token: null,
            isAuthenticated: false,
            hasCompletedOnboarding: false,
            isHydrated: false,
            splashDone: false,

            login: (user, token) => {
                set({
                    user,
                    token,
                    isAuthenticated: true,
                })
            },

            logout: () => {
                set({
                    user: null,
                    token: null,
                    isAuthenticated: false,
                })
            },

            setOnboardingComplete: () => {
                set({ hasCompletedOnboarding: true })
            },

            setSplashDone: () => {
                set({ splashDone: true })
            },

            setHydrated: (state) => {
                set({ isHydrated: state })
            },

        }),

        {
            name: "auth-storage",
            storage: createJSONStorage(() => AsyncStorage),
            partialize: (state) => ({
                user: state.user,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
                hasCompletedOnboarding: state.hasCompletedOnboarding,
            }),
            onRehydrateStorage: () => (state) => {
                state?.setHydrated(true)
            }
        }
    )
)














