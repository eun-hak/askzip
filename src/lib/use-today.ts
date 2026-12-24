'use client';

import { useSyncExternalStore } from 'react';
import { todayInSeoul } from './calculators';

const subscribe = () => () => {};

/**
 * 오늘 날짜(한국, yyyy-mm-dd).
 * 화면은 배포할 때 한 번 만들어지므로 처음에는 그때의 날짜(initialDate)를 쓰고,
 * 브라우저에서 화면이 뜬 뒤 실제 날짜로 바꾼다.
 */
export function useToday(initialDate: string): string {
  return useSyncExternalStore(
    subscribe,
    () => todayInSeoul(),
    () => initialDate
  );
}
