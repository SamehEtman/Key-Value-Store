import crc32 from "crc/crc32";
import { Constants } from "./Constants";

export class Encoder {
  encode(key: string, value: string, shouldDelete: number = 0): Buffer {
    const keyBuffer = Buffer.from(key, "utf-8");
    const valueBuffer = Buffer.from(value, "utf-8");

    const timeStamp = BigInt(Date.now());

    const buffer = Buffer.alloc(
      Constants.DATA_OFFSET + keyBuffer.length + valueBuffer.length
    );
    buffer.writeUint8(shouldDelete, Constants.FLAG_OFFSET);
    buffer.writeBigUInt64BE(timeStamp, Constants.TSTMP_OFFSET);
    buffer.writeUint32BE(keyBuffer.length, Constants.KEY_SIZE_OFFSET);

    buffer.writeUint32BE(valueBuffer.length, Constants.VAL_SIZE_OFFSET);

    keyBuffer.copy(buffer, Constants.DATA_OFFSET);
    valueBuffer.copy(buffer, Constants.DATA_OFFSET + keyBuffer.length);

    const crcStr = crc32(buffer.subarray(Constants.TSTMP_OFFSET));
    buffer.writeUint32BE(crcStr, Constants.CRC_OFFSET);

    return buffer;
  }
}
