// גשר תקשורת מול מפת האקוסיסטם החיצונית
// פועל באמצעות postMessage לחלון ההורה (האקוסיסטם)
// אם בעתיד יסופק SDK ייעודי - יוחלף בקלות
import type { MapAction } from '@/types/map.types';

// שם הערוץ ב-postMessage כדי לזהות הודעות של Zchat
const CHANNEL = 'zchat:map';

// סוג ההודעה היוצאת לאקוסיסטם
interface OutgoingMessage {
  channel: typeof CHANNEL;
  action: MapAction;
  timestamp: number;
}

// שולח פעולת מפה לאקוסיסטם
export const dispatchMapAction = (action: MapAction): void => {
  const msg: OutgoingMessage = {
    channel: CHANNEL,
    action,
    timestamp: Date.now(),
  };
  // 🔧 התאם את היעד (target) לפי האקוסיסטם בפועל - parent / opener / specific origin
  window.parent?.postMessage(msg, '*');
};

// שולח מספר פעולות ברצף
export const dispatchMapActions = (actions: MapAction[]): void => {
  actions.forEach(dispatchMapAction);
};
