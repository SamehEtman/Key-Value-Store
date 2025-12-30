import { Decoder } from "./Decoder";
import { Encoder } from "./Encoder";

const encoder = Encoder.getInstance()

const buff = encoder.encode('sameh', 'basha')
console.log(buff)

console.log(buff.toString())


const decorder = Decoder.getInstance()
const obj = decorder.decode(buff)

console.log(obj)