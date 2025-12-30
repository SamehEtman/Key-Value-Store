export type LogRecord = {
    readonly key : string,
    readonly value : string,
    readonly timestamp: bigint,
    readonly crc32 : number
}