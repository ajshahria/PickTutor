import { headers } from "next/headers"
import { auth } from "./auth"

// All tutor data with search and date range filtering
export const getAllTutorsInfo = async (search = "", startDate = "", endDate = "") => {
    let url = `${process.env.NEXT_PUBLIC_SERVER_URI}/tutors?search=${encodeURIComponent(search)}`;
    if (startDate) url += `&startDate=${encodeURIComponent(startDate)}`;
    if (endDate) url += `&endDate=${encodeURIComponent(endDate)}`;

    const res = await fetch(url, {
        cache: 'no-store'
    });
    const data = await res.json();
    return data;
}

// Home page 6 tutors info ($limit)
export const getSixTutorsInfo = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/six-tutors`, {
        cache: 'no-store'
    });
    const data = await res.json();
    return data;
}

// Tutor Details page (private)
export const getTutorDetailsInfo = async (id) => {
    try {
        const { token } = await auth.api.getToken({
            headers: await headers()
        });

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/tutors/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token || ''}`,
                'Content-Type': 'application/json',
            },
            cache: 'no-store'
        });

        if (!res.ok) {
            console.error(`Fetch Failed: Status ${res.status}`);
            return null;
        }

        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Tutor data fetch error:", error);
        return null;
    }
}

// My Tutors (private)
export const getMyAddTutorsInfo = async (user) => {
    try {
        const { token } = await auth.api.getToken({
            headers: await headers()
        });

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/my-tutors?email=${encodeURIComponent(user.email)}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            cache: 'no-store'
        });

        if (!res.ok) {
            const errorData = await res.json();
            console.error("Backend Error:", errorData.message);
            return [];
        }

        return await res.json();
    } catch (error) {
        console.error("Fetch failed:", error.message);
        return [];
    }
};

// My Session Bookings (private)
export const getBookingData = async (id) => {
    try {
        const { token } = await auth.api.getToken({
            headers: await headers()
        });

        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URI}/my-bookings/${id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            cache: 'no-store'
        });
        const data = await res.json();
        return data;
    } catch (error) {
        console.error("Fetch bookings failed:", error);
        return [];
    }
}