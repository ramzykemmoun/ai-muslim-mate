import axios from "axios";
import { format } from "date-fns";
import { Prayers } from "../interfaces/prayer-times.interfaces";

export const prayerTimes = {
  get: async (
    city: string,
    country: string,
    date?: string,
    method?: string,
  ): Promise<Prayers> => {
    const params = {
      city,
      country,
      date: date ?? format(new Date(), "yyyy-MM-dd"),
      method: method ?? "1",
    };
    const response = await axios.get(
      "https://prayer-time-api.pages.dev/api/prayer-times",
      { params },
    );
    return response.data;
  },
};
