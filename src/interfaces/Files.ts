import type { Metadata } from "./Metadata";

export interface Files {
  id: string;
  metadata: Metadata;
  file: File;
}