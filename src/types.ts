export type LogRecord = {
  readonly key: string;
  readonly value: string;
  readonly timestamp: bigint;
  readonly crc32: number;
  isDeleted?: boolean

};

export interface IndexEntry {
  fileId: string;
  offset: number;
  size: number;
  timestamp?: number;
}
