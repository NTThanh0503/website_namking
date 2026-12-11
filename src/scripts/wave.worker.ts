// Vẽ sóng hạt đầu trang trong luồng nền để cuộn trang và các hiệu ứng khác không bị khựng.
// Nhận từ trang: { canvas } (một lần), { size: [rộng, cao, dpr] }, { run: boolean }.
import { createWave } from './wave';

let wave: ReturnType<typeof createWave> = null;
self.onmessage = (e: MessageEvent<{ canvas?: OffscreenCanvas; size?: [number, number, number]; run?: boolean }>) => {
  const { canvas, size, run } = e.data;
  if (canvas) wave = createWave(canvas);
  if (size) { wave?.resize(...size); wave?.redraw(); }
  if (run !== undefined) wave?.run(run);
};
