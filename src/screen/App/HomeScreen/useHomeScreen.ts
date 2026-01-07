import { useEffect, useState } from "react";
import { getUserProfile, } from "../../../api/auth/authApi";

export function useHomeScreen() {

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const data = await getUserProfile();
            if (data) {

            }
        } catch (error) {
            console.error("Failed to fetch profile:", error);
        }
    };

    return {
        fetchUserProfile,
    }

}