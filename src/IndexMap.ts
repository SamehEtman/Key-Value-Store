import { IndexEntry } from "./types";

export class IndexMap {
  constructor(private indexMap: Map<string, IndexEntry>) {}

  get(key: string): IndexEntry {
    const value = this.indexMap.get(key);
    if (!value) throw new Error("Value not found");
    return value;
  }

  set(key: string, entry: IndexEntry): void {
    
    this.indexMap.set(key, entry);
  }

  delete(key: string) {
    this.indexMap.delete(key);
  }

  keys(): Iterator<string> {
    return this.indexMap.keys();
  }
}
