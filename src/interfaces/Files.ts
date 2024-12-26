import type { Metadata } from "./Metadata";

export interface Files {
  id: string;
  index: number;
  metadata: Metadata;
  file: File;
}