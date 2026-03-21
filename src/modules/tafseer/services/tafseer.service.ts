import axios from "axios";

export const tafseer = {
  async getTafseer(surah: number, ayah: number, tafseerId: number = 1) {
    const response = await axios.get(
      `http://api.quran-tafseer.com/tafseer/${tafseerId}/${surah}/${ayah}`,
    );
    return response.data;
  },
};
