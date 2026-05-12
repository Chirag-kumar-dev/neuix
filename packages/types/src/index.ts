/**
 * Shared Neuix type definitions.
 */
export type NeuixPackageName = string;

export interface NeuixPackageMeta {
  readonly name: NeuixPackageName;
  readonly version: string;
}
