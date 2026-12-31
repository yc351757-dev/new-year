/**
 * Lightweight IndexedDB helper so an uploaded audio file (e.g. MP3/M4A/OGG)
 * stays saved locally in the browser across refreshes and replays.
 * Never uploads anything to any external server.
 */

const DB_NAME = 'our_little_universe_audio_v1';
const STORE_NAME = 'audio_files';
const SONG_KEY = 'primary_song';

export interface StoredAudioRecord {
  blob: Blob;
  name: string;
  savedAt: number;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveUploadedAudio(file: File): Promise<void> {
  const db = await openDb();
  const record: StoredAudioRecord = {
    blob: file,
    name: file.name,
    savedAt: Date.now(),
  };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(record, SONG_KEY);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function loadUploadedAudio(): Promise<StoredAudioRecord | null> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(SONG_KEY);
      req.onsuccess = () => {
        db.close();
        const result = req.result as StoredAudioRecord | undefined;
        resolve(result && result.blob ? result : null);
      };
      req.onerror = () => {
        db.close();
        reject(req.error);
      };
    });
  } catch {
    return null;
  }
}

export async function clearUploadedAudio(): Promise<void> {
  try {
    const db = await openDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(SONG_KEY);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error);
      };
    });
  } catch {
    // Ignore errors
  }
}
