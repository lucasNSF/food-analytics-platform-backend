import { ICubeDataTransformer } from '../contracts/cube-data-transformer.contract';

export abstract class BaseCubeDataTransformer implements ICubeDataTransformer {
  private nextTransformer: ICubeDataTransformer | null = null;

  setNext(transformer: ICubeDataTransformer) {
    this.nextTransformer = transformer;
  }

  async transform(
    cubeData: Record<string, string | number>,
  ): Promise<Record<string, string | number>> {
    if (this.nextTransformer) {
      return await this.nextTransformer.transform(cubeData);
    }

    return cubeData;
  }
}
