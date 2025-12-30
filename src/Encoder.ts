import crc32 from 'crc/crc32';
import { Constants } from './Constants';


export class Encoder {
  static instance: Encoder;
  private constructor() {}
  public static getInstance(): Encoder {
    if (!Encoder.instance) {
      Encoder.instance = new Encoder();
    }
    return Encoder.instance;
  }


  encode(key : string, value : string) : Buffer  {
    const keyBuffer = Buffer.from(key, 'utf-8');
    const valueBuffer = Buffer.from(value , 'utf-8');

    const timeStamp = BigInt(Date.now());

    const buffer = Buffer.alloc(20 + keyBuffer.length + valueBuffer.length);
    buffer.writeBigUInt64BE(timeStamp , Constants.TSTMP_OFFSET)
    buffer.writeUint32BE(keyBuffer.length , Constants.KEY_SIZE_OFFSET)

    buffer.writeUint32BE(valueBuffer.length , Constants.VAL_SIZE_OFFSET)

    buffer.copy(keyBuffer , Constants.DATA_OFFSET)
    buffer.copy(valueBuffer , Constants.DATA_OFFSET + keyBuffer.length)

    const crcStr = crc32(buffer.subarray(Constants.TSTMP_OFFSET));
    buffer.writeUint32BE(crcStr , Constants.CRC_OFFSET)

    return buffer
    
  }
}
