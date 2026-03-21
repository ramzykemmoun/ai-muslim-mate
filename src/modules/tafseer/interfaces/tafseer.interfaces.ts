export interface TafseerActionInput {
  action: "getTafseer";
  surah: number;
  ayah: number;
  tafseerId?: number;
}

export interface TafseerResult {
  data: any;
}
