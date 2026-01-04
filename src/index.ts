import { Decoder } from "./Decoder";
import { Encoder } from "./Encoder";

const encoder = new Encoder();

const buff = encoder.encode("sameh", "basdddfha");
console.log(buff);

console.log(buff.toString());

const decorder = new Decoder();
const obj = decorder.decode(buff);

console.log(obj);
