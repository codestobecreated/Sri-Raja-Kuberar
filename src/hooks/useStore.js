'use client';
import { useSyncExternalStore } from 'react';
import { getVersion, subscribe } from '@/lib/store/local';
import { appointmentsOn, connection, memberOffer, online, ownReviews, placesTaken, readData } from '@/lib/store/sync';

const NONE = [];

/** A saved value that re-renders the component when it changes. `fallback` must be a constant. */
export const useStored = (key, fallback = null) =>
  useSyncExternalStore(subscribe, () => readData(key, fallback), () => fallback);

/** Saved bookings, orders, donations … (all devotees' records while staff use /admin) */
export const useRecords = key => useStored(key, NONE);

/** { name, mobile … }: the signed-in devotee, or a guest who has booked in this browser */
export const useUser = () => useStored('user', null);

/** The signed-in devotee, or null */
export function useAccount() {
  const user = useUser();
  return user?.guest === false ? user : null;
}

/** Places taken, counted by the backend for all devotees */
export function usePlaces() {
  useSyncExternalStore(subscribe, getVersion, () => 0);
  return { placesTaken, appointmentsOn };
}

const OFFLINE = { pay: false, ship: false };
/** Which online services are set up: { pay: Razorpay, ship: Shiprocket } */
export const useOnline = () => useSyncExternalStore(subscribe, online, () => OFFLINE);

/** { plan, off }: the member's discount on poojas, or null */
export const useMemberOffer = () => useSyncExternalStore(subscribe, memberOffer, () => null);

const NO_REVIEWS = { open: [], mine: [] };
/** { open, mine }: what this visitor can review, and has reviewed */
export const useOwnReviews = () => useSyncExternalStore(subscribe, ownReviews, () => NO_REVIEWS);

export const useConnection = () => useSyncExternalStore(subscribe, connection, () => 'checking');
