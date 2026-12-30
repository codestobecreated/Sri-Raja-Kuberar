'use client';
import { sortStreams } from '@/lib/streams';
import { useHydrated, useInterval } from './useBrowser';
import { useStored } from './useStore';

const NONE = [], NOTHING = { live: null, ahead: NONE, past: NONE };

/** { live, ahead, past }: the streams staff have entered, sorted anew every half minute */
export function useStreams() {
  const list = useStored('adm_live', NONE), ready = useHydrated();
  useInterval(null, 30e3);
  return ready && Array.isArray(list) ? sortStreams(list) : NOTHING;
}
