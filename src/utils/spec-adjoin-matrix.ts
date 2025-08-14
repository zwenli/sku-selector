import { AdjoinMatrix, type AdjoinType } from "./adjoin-matrix";

export type SpecOptionType = {
  spuId: string;
  specKey: string;
  specName: string;
  optionValues: string[];
};

export type SpecMapperType = {
  specCombination: string[];
  skuId: string;
};

// export type SpecStateType = {
//   specOptions: SpecOptionType[];
//   specMappers: SpecMapperType[];
// }

export class SpecAdjoinMatrix extends AdjoinMatrix {
  specOptions: SpecOptionType[];
  specMappers: SpecMapperType[];

  constructor(specOptions: SpecOptionType[], specMappers: SpecMapperType[]) {
    const vertex = specOptions.reduce(
      (pre: AdjoinType, cur) => pre.concat(cur.optionValues),
      [],
    );
    super(vertex);
    this.specOptions = specOptions;
    this.specMappers = specMappers;
    // 根据可选规格列表矩阵创建
    this.initSpec();
    // 同级顶点创建
    this.initSameLevel();
  }

  /**
   * 根据可选规格组合填写邻接矩阵的值
   */
  initSpec() {
    this.specMappers.forEach((item) => {
      this.fillInSpce(item.specCombination);
    });
  }

  // 填写同级点
  initSameLevel() {
    // 获得初始所有可选项
    const availableSpecOptions = this.getCollection(this.vertex);
    this.specOptions.forEach((item) => {
      const params: AdjoinType = [];
      // 获取同级别顶点
      item.optionValues.forEach((value) => {
        if (availableSpecOptions.includes(value)) {
          params.push(value);
        }
      });
      // 同级点位创建
      this.fillInSpce(params);
    });
  }

  /*
   * @params
   * 传入顶点数组，查询出可选规格
   */
  getAvailableSpecOptions(params: AdjoinType) {
    let specOptionCanChoose: AdjoinType = [];
    if (params.some(Boolean)) {
      // 获取可选项（交集）
      specOptionCanChoose = this.getUnions(params.filter(Boolean));
    } else {
      // 所有可选项
      specOptionCanChoose = this.getCollection(this.vertex);
    }
    return specOptionCanChoose;
  }

  /*
   * @params
   * 填写邻接矩阵的值
   */
  fillInSpce(params: AdjoinType) {
    for (const param of params) {
      this.setAdjoinVertexs(param, params);
    }
  }
}
