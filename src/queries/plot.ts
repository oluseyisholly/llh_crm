import { instance, next } from "./base";

export const fetchPlot = async (investorId?: string) => {
  const { data } = await instance()
    .get(`/plots/all`, { params: { investorId } })
    .catch(next);
  return data?.data?.edges;
};
