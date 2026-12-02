
import {
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";

import {
  mkdir,
  writeFile,
  unlink,
} from "node:fs/promises";

import {
  join,
  dirname,
  resolve,
} from "node:path";

import { StorageService } from "./storage.interface";

@Injectable()
export class LocalStorageService implements StorageService {
  private readonly root = resolve(process.cwd(), "uploads");

  async put(
    key: string,
    body: Buffer,
    contentType: string,
  ): Promise<void> {
    const fullPath = resolve(this.root, key);

    // Security: prevent writing outside uploads directory
    if (
      fullPath !== this.root &&
      !fullPath.startsWith(this.root + require("node:path").sep)
    ) {
      throw new InternalServerErrorException("Invalid storage path");
    }

    // Create directory if it does not exist
    await mkdir(dirname(fullPath), {
      recursive: true,
    });

    // Write image bytes to disk
    await writeFile(fullPath, body);
  }

  async delete(key: string): Promise<void> {
    const fullPath = resolve(this.root, key);

    if (
      fullPath !== this.root &&
      !fullPath.startsWith(this.root + require("node:path").sep)
    ) {
      throw new InternalServerErrorException("Invalid storage path");
    }

    try {
      await unlink(fullPath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
        throw error;
      }
    }
  }

  urlFor(key: string): string {
    return `/uploads/${key}`;
  }
}