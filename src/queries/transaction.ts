import { instance, next } from "./base";

export const fetchTransaction = async (investorId?: string) => {
  const { data } = await instance()
    .get(`/transactions`, { params: { investorId } })
    .catch(next);
  return data?.data;
};
