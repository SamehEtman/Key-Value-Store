import { Constants } from "./Constants";
import { LogRecord } from "./types";

export class Decoder {
  private constructor() {}
  static instance: Decoder;
  static getInstance() {
    if (!Decoder.instance) {
      Decoder.instance = new Decoder();
    }
    return Decoder.instance;
  }

  decode(buffer: Buffer): LogRecord {
    const crc32 = buffer.readUInt32BE(Constants.CRC_OFFSET);
    const timestamp = buffer.readBigUInt64BE(Constants.TSTMP_OFFSET);
    const keyLength = buffer.readUInt32BE(Constants.KEY_SIZE_OFFSET);
    const valueLength = buffer.readUInt32BE(Constants.VAL_SIZE_OFFSET);
    const key = buffer
      .subarray(Constants.DATA_OFFSET, Constants.DATA_OFFSET + keyLength)
      .toString();
    const value = buffer
      .subarray(
        Constants.DATA_OFFSET + keyLength,
        Constants.DATA_OFFSET + keyLength + valueLength
      )
      .toString();

    return {
      crc32,
      timestamp,
      key,
      value,
    };
  }
}
