// 邻接矩阵

export type AdjoinType = string[];

export class AdjoinMatrix {
  vertex: AdjoinType;
  quantity: number;
  adjoinArray: number[];

  constructor(vertex: AdjoinType) {
    this.vertex = vertex;
    this.quantity = vertex.length;
    this.adjoinArray = [];
    this.init();
  }

  init() {
    this.adjoinArray = new Array(this.quantity * this.quantity).fill(0);
  }

  /**
   * 设置邻接顶点
   * @param id 顶点
   * @param sides 邻接顶点
   */
  setAdjoinVertexs(id: string, sides: AdjoinType) {
    const pIndex = this.vertex.indexOf(id);
    sides.forEach((side) => {
      const index = this.vertex.indexOf(side);
      this.adjoinArray[pIndex * this.quantity + index] = 1;
    });
  }

  /**
   * 获取顶点的列
   * @param id 顶点
   * @returns 列
   */
  getVertexCol(id: string): number[] {
    const index = this.vertex.indexOf(id);
    const col: number[] = [];
    for (let i = 0; i < this.quantity; i++) {
      col.push(this.adjoinArray[i * this.quantity + index]);
    }
    return col;
  }

  /**
   * 传入一个顶点数组，求出该数组所有顶点的列的和
   * @param params 顶点数组
   * @returns 列的和
   */
  getColSum(params: AdjoinType): number[] {
    const paramsVertex: number[][] = params.map((id) => this.getVertexCol(id));
    const paramsVertexSum: number[] = [];
    this.vertex.forEach((_, index) => {
      const rowTotal = paramsVertex.reduce((pre, cur) => pre + cur[index], 0);
      paramsVertexSum.push(rowTotal);
    });
    return paramsVertexSum;
  }

  /**
   * 传入一个顶点数组，求出并集
   * @param params 顶点数组
   * @returns 并集
   */
  getCollection(params: AdjoinType): AdjoinType {
    const paramsColSum = this.getColSum(params);
    const collection: AdjoinType = [];
    paramsColSum.forEach((item, index) => {
      if (item > 0 && this.vertex[index]) {
        collection.push(this.vertex[index]);
      }
    });
    return collection;
  }

  /**
   * 传入一个顶点数组，求出交集
   * @param params 顶点数组
   * @returns 交集
   */
  getUnions(params: AdjoinType): AdjoinType {
    const paramsColSum = this.getColSum(params);
    const unions: AdjoinType = [];
    paramsColSum.forEach((item, index) => {
      if (item >= params.length && this.vertex[index]) {
        unions.push(this.vertex[index]);
      }
    });

    return unions;
  }
}
