import axios from "axios";
import {
  HadithResponse,
  HadithSearchParams,
} from "../interfaces/hadith.interfaces";

export const hadith = {
  getHadith: async (params: HadithSearchParams): Promise<HadithResponse> => {
    const response = await axios.get(
      `https://www.hadithapi.com/api/hadiths/?apiKey=${process.env.HADITH_API_KEY}`,
      {
        params,
      },
    );
    return response.data;
  },
};
