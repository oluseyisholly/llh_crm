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
