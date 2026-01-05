import path from "node:path";
import { Decoder } from "./Decoder";
import { Encoder } from "./Encoder";
import { KVStore } from "./KVStore";


const kvStore = new KVStore(path.join(__dirname,'..', 'data'))
// kvStore.set('sameh' , 'etman')
// kvStore.set('baba', 'elmagaal');
kvStore.open()
console.log(kvStore.get('sameh'))
console.log(kvStore.get('baba'))