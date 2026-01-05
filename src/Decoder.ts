import crc32 from "crc/crc32";
import { Constants } from "./Constants";
import { LogRecord } from "./types";

export class Decoder {
  decode(buffer: Buffer): LogRecord {
    if (buffer.length < Constants.DATA_OFFSET) {
      throw new Error(`Buffer too small: ${buffer.length}`);
    }
    const isDeleted = Boolean(buffer.readUInt8(Constants.FLAG_OFFSET));
    const crc32Str = buffer.readUInt32BE(Constants.CRC_OFFSET);

    const dataCrc = crc32(buffer.subarray(Constants.TSTMP_OFFSET));

    if (dataCrc !== crc32Str) {
      throw new Error("Invalid record");
    }

    const timestamp = buffer.readBigUInt64BE(Constants.TSTMP_OFFSET);
    const keyLength = buffer.readUInt32BE(Constants.KEY_SIZE_OFFSET);

    const valueLength = buffer.readUInt32BE(Constants.VAL_SIZE_OFFSET);

    if (buffer.length < Constants.DATA_OFFSET + keyLength + valueLength) {
      throw new Error("Truncated record");
    }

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
      crc32: crc32Str,
      timestamp,
      key,
      value,
      isDeleted,
    };
  }
}
