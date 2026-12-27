# ReSTIR Studio · CS171

[打开画廊](https://cs171restirproject.github.io/ReSTIR_base/) · [对比 Seven 原始画面](https://cs171restirproject.github.io/ReSTIR_base/#scene=seven&mode=split&style=raw&b=residual&a=st&cut=50) · [观看演示录像](https://cs171restirproject.github.io/ReSTIR_base/#scene=studio&mode=replay)

上海科技大学 CS171 课程项目。我们用 C++17 和 Vulkan Ray Query 实现了直接光与间接光的采样与复用，并在多光源场景下比较不同估计方法。本仓库提供独立的静态作品集。

![Zero Day Seven 残差着色，降噪后](assets/seven-residual-clean.png)

## 可以看什么

- **画廊**　Zero Day Seven、Bistro Café、Daylight 与 Gallery，共 36 张 1920 × 1080 PNG。点击场景名和算法名切换结果。
- **对比**　拖动中线，点击 A 和 B 标签切换方法。选取像素后移动分界线，观察相同位置的显示色值。参考图单独标注。
- **视频**　三条漫游路径分别提供原始与降噪录像，左侧是 RIS，右侧是 ReSTIR DI + GI。视频经过有损压缩，定点取色请使用画廊的 PNG。另有一段 52 秒软件操作录屏。
- **分享**　点击右上角「复制链接」保留场景、方法、滤波状态和分屏位置。视频模式可分享当前时刻。

所有结果均为预先渲染。网页只加载图片、视频与本地静态资源。查看者无需安装程序，无需访问计算节点。

## 素材署名

[Zero Day](https://developer.nvidia.com/orca/beeple-zero-day) 由 Mike Winkelmann 和 Kate Anderson 创作，2019，遵循 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。本项目转换场景、选取静态机位并重新渲染。[Amazon Lumberyard Bistro](https://developer.nvidia.com/orca/amazon-lumberyard-bistro) 经 [PBRT 场景库](https://github.com/mmp/pbrt-v4-scenes/tree/30cf4a0346ae5a80a2d7a530a3ef7d0fa4f70572/bistro) 转换，夜景重新设置了部分灯光。Gallery 为项目内置实验场景。
