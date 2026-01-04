import fs from "fs";

export class Log {
  constructor(private file: string) {}

  append(buffer: Buffer): { offset: number; size: number } {
    try {
      const offset = fs.existsSync(this.file) ? fs.statSync(this.file).size : 0;
      fs.appendFileSync(this.file, buffer);
      return { offset, size: buffer.length };
    } catch (error) {
      throw error;
    }
  }

  readAt(offset: number, size: number): Buffer {
    const fd = fs.openSync(this.file, "r");
    const buffer = Buffer.alloc(size);
    fs.readSync(fd, buffer, 0, size, offset);
    fs.closeSync(fd);
    return buffer;
  }
}
