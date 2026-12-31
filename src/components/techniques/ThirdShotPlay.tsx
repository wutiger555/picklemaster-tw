import CourtBoard from '../board/CourtBoard';
import type { Board } from '../../data/boards';

/** 第三球怎麼扭轉開局：從發球到四個人都站上廚房線 */
const BOARD: Board = {
  start: { you: [15, 45.5], mate: [5, 45.5], a: [5, -1.5], b: [15, 14.4] },
  steps: [
    { shot: { from: [15, 45], to: [5.5, 6], by: 'us', h: 0.4 }, note: '你發球，兩個人都先留在底線，因為下一拍也要等落地' },
    { shot: { from: [5, -0.6], to: [8, 38], by: 'them', h: 0.4 }, moves: [{ who: 'a', to: [5, 14.4] }, { who: 'mate', to: [7.5, 42] }], note: '對方接深，兩個人都站上廚房線，先佔上風' },
    { shot: { from: [7.8, 41], to: [11, 18.5], by: 'us', h: 0.65 }, moves: [{ who: 'mate', to: [6.5, 36] }, { who: 'you', to: [14.5, 36] }], note: '第三球輕輕放進廚房，對方只能等落地再往上挑，你們趁機往前' },
    { shot: { from: [11.2, 15.6], to: [9.5, 25.5], by: 'them', h: 0.4 }, moves: [{ who: 'mate', to: [5.5, 30] }, { who: 'you', to: [14.5, 30] }], note: '四個人都在廚房線，變回平手，接下來比耐心' },
  ],
};

const ThirdShotPlay = () => <CourtBoard board={BOARD} layout="landscape" label="第三球下切後，兩個人一起上網的站位與球路" />;

export default ThirdShotPlay;
