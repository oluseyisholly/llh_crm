/* eslint-disable @typescript-eslint/ban-ts-comment */
import axios, { AxiosError } from "axios";

export const instance = () => {
    const token = localStorage.getItem('llh-tk')
  const base = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
    timeout: 150000,
    headers: {
      "Content-Type": "application/json",
      withCredentials: true,
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
  });

  return base;
};

export const next = (e: AxiosError) => {
  throw new Error(
    // @ts-ignore
    e.response?.data ? e.response.data?.message : "Something went wrong"
  );
};
