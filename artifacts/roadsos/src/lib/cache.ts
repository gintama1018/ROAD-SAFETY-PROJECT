const DB_NAME = "roadsos-cache";
const DB_VERSION = 1;
const STORE_NAME = "nearby";

interface CacheEntry<T> {
  key: string;
  data: T;
  timestamp: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "key" });
      }
    };
    req.onsuccess = (e) => resolve((e.target as IDBOpenDBRequest).result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveToCache<T>(key: string, data: T): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const entry: CacheEntry<T> = { key, data, timestamp: Date.now() };
    store.put(entry);
    await new Promise<void>((res, rej) => {
      tx.oncomplete = () => res();
      tx.onerror = () => rej(tx.error);
    });
    db.close();
  } catch {
    /* non-fatal: silently ignore cache write errors */
  }
}

export async function getFromCache<T>(
  key: string
): Promise<{ data: T; ageMs: number } | null> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(key);
    const result = await new Promise<CacheEntry<T> | undefined>((res, rej) => {
      req.onsuccess = () => res(req.result as CacheEntry<T>);
      req.onerror = () => rej(req.error);
    });
    db.close();
    if (!result) return null;
    return { data: result.data, ageMs: Date.now() - result.timestamp };
  } catch {
    return null;
  }
}

export function formatCacheAge(ageMs: number): string {
  const mins = Math.round(ageMs / 60000);
  if (mins < 60) return `${mins} min${mins !== 1 ? "s" : ""} ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs !== 1 ? "s" : ""} ago`;
  const days = Math.round(hrs / 24);
  return `${days} day${days !== 1 ? "s" : ""} ago`;
}
