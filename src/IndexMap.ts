import { IndexEntry } from "./types";

export class IndexMap {
  indexMap: Map<string, IndexEntry>;
  constructor(map?: Map<string, IndexEntry>) {
    if (map) {
      this.indexMap = map;
    } else {
      this.indexMap = new Map<string, IndexEntry>();
    }
  }

  get(key: string): IndexEntry | undefined {
    return this.indexMap.get(key);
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
