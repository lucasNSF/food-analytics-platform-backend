export interface ICubeDataTransformer {
  setNext(transformer: ICubeDataTransformer): void;

  transform(
    cubeData: Record<string, string | number>,
  ): Promise<Record<string, string | number>>;
}
