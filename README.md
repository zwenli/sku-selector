# sku-selector

一个基于React + TypeScript实现的SKU规格选择器，用于电商场景下的商品规格选择功能，支持多级规格联动。

在常见的业务场景中，需要根据用户每次选择的规格，找出剩下可选和不可选的规格。通过邻接矩阵的方式，将规格之间的关系表示出来，从而实现规格的可选性判断。

当用户选择某个规格时，可以通过邻接矩阵，找出与该规格相关的其他规格（列/集合）。选取多个规格时，其可选项就是所选规格相关的其他规格（列/集合）求交集。

## 技术栈

- **前端框架**: React 19 + TypeScript
- **构建工具**: Vite
- **样式方案**: Tailwind CSS
- **代码规范**: ESLint + Biome
- **包管理**: npm

## 参考
- [https://github.com/xieyezi/sku-algorithm](https://github.com/xieyezi/sku-algorithm)
