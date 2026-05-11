import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const sendContactForm = async (data: any) => {
  try {
    const response = await axios.post(`${API_URL}/api/contact`, data);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.error || "Something went wrong");
  }
};
