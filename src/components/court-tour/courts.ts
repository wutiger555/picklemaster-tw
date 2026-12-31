import type { CourtLook } from '../scene3d/PlayCourt';

/** 可以走進去的球場。模型在 public/3d/venue，來自 APP「匹克球硬邦幫」 */
export interface TourCourt {
  id: string;
  name: string;
  place: string;
  about: string;
  look: CourtLook;
  sun: [number, number, number];
  /** 高處鏡頭的位置 */
  high: [number, number, number];
  /** 場邊鏡頭站在哪個角度（0＝正後方，正的往右） */
  side: number;
  sky: string;
}

export const TOUR: TourCourt[] = [
  {
    id: 'youth_park',
    name: '青年公園',
    place: '台北萬華',
    about: '紅色走道夾著四面綠色球場，旁邊就是大樹和青年路。羽球和匹克球共用，廚房線畫成黃色。',
    look: { court: '#49775f', kitchen: '#49775f', line: '#ecebe0', kitchenLine: '#f2c230' },
    sun: [-7, 13, -9],
    high: [-0.8, 6, 13],
    side: -0.5,
    sky: '#a9d3ea',
  },
  {
    id: 'taichung_station',
    name: '臺中車站',
    place: '台中，二樓廣場',
    about: '2026 年 8 月，亞洲菁英匹克球聯盟首站把球場搬進車站二樓。抬頭就是白色拱桁架。',
    look: { court: '#39477e', kitchen: '#4a5a99', line: '#f2f2ef' },
    sun: [-8, 14, 10],
    high: [4.2, 5.9, 13.4],
    side: 0.36,
    sky: '#b9dcf0',
  },
  {
    id: 'lukang_lujiang',
    name: '鹿江光電球場',
    place: '彰化鹿港',
    about: '學校裡的光電大棚，底下排得下 17 面匹克球場，下雨也能打。',
    look: { court: '#334b8d', kitchen: '#516438', line: '#f3f3e8' },
    sun: [-4, 12, 11],
    high: [1.6, 5, 14],
    side: 0.62,
    sky: '#b5dbef',
  },
  {
    id: 'rosegarden',
    name: '新生公園',
    place: '台北中山，玫瑰園旁',
    about: '三面羽球場頭尾相接，中間那面用黃膠帶貼出匹克球線。旁邊有噴水池和玫瑰花圃。',
    look: { apron: { color: '#3f6f58', w: 4.548, l: 22.5 }, court: '#3f6f58', kitchen: '#3f6f58', line: '#f2c230' },
    sun: [-6, 13, 8],
    high: [5.2, 6.6, 13.8],
    side: 0.62,
    sky: '#a9d3ea',
  },
];

export interface TourNote {
  id: string;
  title: string;
  text: string;
}
