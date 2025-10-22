import { instance, next } from "./base";

export const fetchTransaction = async (investorId?: string) => {
  const { data } = await instance()
    .get(`/transactions`, { params: { investorId } })
    .catch(next);
  return data?.data;
};

export const getDashboard = async () => {
  const { data } = await instance()
    .get(`/dashboard`)
    .catch(next);
  return data?.data;
};

export const fetchPayment = async (page: number, search: string) => {
  const { data } = await instance()
    .get(`/payments/all`, { params: { page, ...(search && { search }) } })
    .catch(next);
  return data?.data;
};