import Dexie, { type Table } from "dexie";
import type { PersistedState } from "./types";

interface KV {
  key: string;
  value: unknown;
}

class EgeDB extends Dexie {
  kv!: Table<KV, string>;
  constructor() {
    super("ege-kesfet");
    this.version(1).stores({ kv: "key" });
  }
}

export const db = new EgeDB();

export async function loadPersisted(): Promise<PersistedState | null> {
  try {
    const row = await db.kv.get("state");
    return (row?.value as PersistedState) ?? null;
  } catch {
    return null;
  }
}

export async function savePersisted(state: PersistedState): Promise<void> {
  try {
    await db.kv.put({ key: "state", value: state });
  } catch {
    /* storage full or unavailable */
  }
}

export async function clearPersisted(): Promise<void> {
  await db.kv.clear();
}
