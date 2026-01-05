import path from "node:path";
import fs from "fs";
import { Decoder } from "./Decoder";
import { Encoder } from "./Encoder";
import { IndexMap } from "./IndexMap";
import { Log } from "./Log";
import { Constants } from "./Constants";

export class KVStore {
  log: Log;
  encoder = new Encoder();
  decoder = new Decoder();
  indexMap: IndexMap;
  filePath: string;
  constructor(private directory: string) {
    this.indexMap = new IndexMap();
    this.filePath = path.join(directory, "wal.log");
    this.log = new Log(path.join(directory, "wal.log"));
  }

  open() {
    if (!fs.existsSync(this.filePath)) return;
    const logFile = fs.readFileSync(this.filePath);
    const finalOffset = fs.statSync(this.filePath).size;
    let offset = 0;
    while (offset < finalOffset) {
      const isDeleted = logFile.readUInt8(offset + Constants.FLAG_OFFSET);
      let keySize = logFile.readUint32BE(offset + Constants.KEY_SIZE_OFFSET);
      let valueSize = logFile.readUint32BE(offset + Constants.VAL_SIZE_OFFSET);
      let key = logFile.subarray(
        Constants.DATA_OFFSET + offset,
        offset + Constants.DATA_OFFSET + keySize
      );
      if (!isDeleted) {
        this.indexMap.set(key.toString(), {
          fileId: this.filePath,
          offset: offset,
          size: Constants.DATA_OFFSET + keySize + valueSize,
        });
      } else {
        this.indexMap.delete(key.toString())
      }
      offset += Constants.DATA_OFFSET + keySize + valueSize;
    }
  }

  close() {
    this.indexMap = new IndexMap();
  }

  set(key: string, value: string): void {
    const encodedKV = this.encoder.encode(key, value);
    const indexEntry = this.log.append(encodedKV);
    this.indexMap.set(key, indexEntry);
  }
  get(key: string) {
    const item = this.indexMap.get(key);
    if (!item) return null;
    const buffer = this.log.readAt(item.offset, item.size);
    const decodedBuffer = this.decoder.decode(buffer);

    if (decodedBuffer.isDeleted) return null;
    return decodedBuffer.value;
  }

  delete(key: string) {
    const encodedData = this.encoder.encode(key, "", 1);
    this.log.append(encodedData);
    this.indexMap.delete(key);
  }
}
