# 提交你喜欢的车

1. Fork 仓库，新建分支，照片放进 photos，使用不重复的英文文件名。限本人授权、公共领域或可再分发的开放许可。保留完整原图来源、摄影者、许可版本与修改说明。
2. 在 cars.js 末尾数组内添加记录，id 取当前最大值加一。brand 写改装厂或车厂，name 精确到版本。hall 填现有展厅或新展厅名称。body 讲改动及用途，detail 写图里能看见的细节。注明厂改、独立改装或原厂版本。reference 链接可核验的技术资料。
3. 可按以下字段填写。请替换所有示例值。

```json
{"id":230,"hall":"日本改装","brand":"厂牌","name":"车型和版本","image":"sample.jpg","body":"改动与用途","detail":"观察位置","credit":"作者 · CC BY 4.0 · 原图缩小","url":"https://example.org/photo","licenseUrl":"https://creativecommons.org/licenses/by/4.0/","reference":"https://example.org/spec"}
```

## 正侧图约定

正侧作品使用透明 PNG，画面向右，车轮水平落地，保留镜子和车顶。实车总长不含留白，印刷车长为实车毫米数除以 64。例：4480 mm 对应 70 mm。请在 PR 附实车尺寸来源和已知偏差。照片不按比例测量。生成图需注明，并提交参考资料，尤其检查轮胎是否完整、轴距、门窗和文字。网页自适应缩放，杂志照片按版心排版。

运行 `node check.cjs`，在浏览器中核对展厅、搜索、细节和 PDF 预览，再发 Pull Request。请确认原创文字同意 CC BY 4.0、代码同意 MIT。编辑审核通过后可加入后续刊期。
