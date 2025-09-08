import { instance, next } from "./base";

export const fetchNotifications = async () => {
  const { data } = await instance()
    .get(`/notifications`)
    .catch(next);
  return data?.data;
};

export const readNotification = async (values: { markAll?: boolean, id?: string }) => {
  const { data } = await instance()
    .post(`/notifications/read`, values)
    .catch(next);
  return data?.data;
};