# 蓝焰回声

《蓝焰回声》是《移动应用开发基础》期末大作业主题一的 HarmonyOS 互动剧情应用。玩家以金克丝的第一人称进入一条架空支线：祖安出现时间裂缝，她在主时间线与另一条时间线之间作出选择，遇见人生不同的 Powder。玩家的行动会改变线索、羁绊、场景和最终结局。

这是基于《双城之战》人物的非官方同人练习。剧情文本、交互逻辑和界面由本项目创作，仓库不使用动画截图、官方音乐或美术素材。封面与涂鸦边框使用生成式工具辅助绘制，页面布局及交互由项目代码实现。项目由吴锐（20240313134，24物联1班，GitHub：`yyy684`）独立完成。仓库地址：[yyy684/blue-echo-harmonyos](https://github.com/yyy684/blue-echo-harmonyos)。

## 功能

- 15 个剧情节点，包含主时间线和平行时间线的独立场景。
- 选项改变线索、羁绊、剧情旗标与当前时间线；条件不足时显示锁定原因。
- 4 张可收集线索卡。玩家在调查板选择两张卡组成推论，解锁隐藏实验室或协作工坊。
- 4 个结局：主时间线公开真相、平行时间线协力修复、独自关闭裂缝、保留两个世界之间的门。
- 每次有效选择或推论后通过 ArkData Preferences 自动保存；关闭并重启后恢复剧情、线索卡和推论。
- 结局图鉴记录已发现结局；开始新周目时保留图鉴。
- 对无效选择、缺失剧情节点、损坏存档和保存失败提供处理。

## 开发环境

| 项目 | 配置 |
| --- | --- |
| IDE | DevEco Studio 5.0.13.240 |
| SDK | HarmonyOS SDK 5.0.5.165，API 17 |
| 兼容 API | API 17 及以上（当前工程配置） |
| 模型与语言 | Stage 模型、ArkTS、ArkUI |
| 数据存储 | ArkData Preferences |

## 运行方式

1. 使用 DevEco Studio 打开克隆后的仓库根目录。
2. 等待工程同步，在 DevEco Studio 中按设备要求配置调试签名。
3. 连接 HarmonyOS 真机，或在 Device Manager 启动兼容的模拟器。
4. 选择 `entry` 模块并点击 Run，进入首页后点击“开始探索”。

也可以在本机 PowerShell 中设置 DevEco Studio 的 SDK 和 JBR 路径后构建；路径按实际安装位置修改：

```powershell
$env:DEVECO_SDK_HOME = 'D:\huawei\DevEco Studio\sdk'
$env:JAVA_HOME = 'D:\huawei\DevEco Studio\jbr'
$env:PATH = "$env:JAVA_HOME\bin;$env:PATH"
& 'D:\huawei\DevEco Studio\tools\hvigor\bin\hvigorw.bat' assembleHap --mode module -p product=default -p module=entry@default --no-daemon
```

当前工程已在本机完成 HAP 构建、剧情逻辑测试及模拟器运行。设备运行与重启恢复证据见下方截图。

## 项目结构

```text
entry/src/main/ets/
├─ data/StoryContent.ts       双时间线剧情与选项数据
├─ data/ClueContent.ts        线索卡与推论配方
├─ model/StoryModel.ts        场景、选项、存档接口
├─ service/StoryEngine.ts     条件判断、状态转移、存档校验
├─ service/StoryRepository.ts Preferences 持久化
└─ pages/                    首页、剧情页、调查板、结局档案页
docs/软件需求说明书.md           功能、架构和接口设计
docs/迭代记录.md                 功能变化、提交与验证证据
tests/storyEngine.test.cjs    正常、边界和异常逻辑测试
tests/storyGraph.test.cjs     全剧情分支与结局可达性检查
tests/storyRepository.test.cjs Preferences 写入失败 Mock 测试
```

## 运行截图与录屏

以下截图来自工程 `com.example.dazuoye` 在 HarmonyOS 模拟器中的实际运行。01～12 为首版，13～18 为调查板迭代，19～22 为涂鸦风视觉迭代：

| 画面 | 证据 |
| --- | --- |
| 首页 | [01-home.jpeg](screenshots/01-home.jpeg) |
| 剧情序章 | [02-story.jpeg](screenshots/02-story.jpeg) |
| 时间线分岔 | [06-square.jpeg](screenshots/06-square.jpeg) |
| 平行时间线中的 Powder | [07-alternate.jpeg](screenshots/07-alternate.jpeg) |
| 终章条件选择 | [09-control.jpeg](screenshots/09-control.jpeg) |
| 平行时间线结局 | [10-ending.jpeg](screenshots/10-ending.jpeg) |
| 结局图鉴 | [11-archive.jpeg](screenshots/11-archive.jpeg) |
| 强制关闭重启后 | [04-restored-home.jpeg](screenshots/04-restored-home.jpeg)、[05-restored-story.jpeg](screenshots/05-restored-story.jpeg) |
| 收集两条线索 | [13-board-collected.jpeg](screenshots/13-board-collected.jpeg) |
| 组合稳定方案 | [14-board-deduction.jpeg](screenshots/14-board-deduction.jpeg) |
| 重启恢复推论 | [15-restored-investigation.jpeg](screenshots/15-restored-investigation.jpeg) |
| 调查板专属场景 | [16-exclusive-workshop.jpeg](screenshots/16-exclusive-workshop.jpeg) |
| 第四结局条件选择 | [17-bridge-choice.jpeg](screenshots/17-bridge-choice.jpeg) |
| 第四结局 | [18-bridge-ending.jpeg](screenshots/18-bridge-ending.jpeg) |
| 涂鸦风首页 | [19-graffiti-home.jpeg](screenshots/19-graffiti-home.jpeg) |
| 手记式剧情页 | [20-graffiti-story.jpeg](screenshots/20-graffiti-story.jpeg) |
| 涂鸦调查板 | [21-graffiti-board.jpeg](screenshots/21-graffiti-board.jpeg) |
| 涂鸦结局图鉴 | [22-graffiti-archive.jpeg](screenshots/22-graffiti-archive.jpeg) |
| 本轮修改后强制关闭、重启并继续剧情 | [23-restored-ending-after-fix.jpeg](screenshots/23-restored-ending-after-fix.jpeg) |

当前界面录屏：[观看涂鸦风四页操作](screenshots/blue-echo-graffiti-ui.mp4)。调查板功能录屏：[观看线索推理与第四结局](screenshots/blue-echo-investigation.mp4)。首版流程录屏：[观看初版模拟器运行视频](screenshots/blue-echo-demo.mp4)。三段视频分别对应仓库中的三个开发阶段。

## 测试

在本机环境运行 `powershell -File tools/test-story.ps1`。15 组测试通过：原有四结局、条件门槛与旧存档迁移测试之外，新增异常存档校验、138 个可达状态的全分支检查，以及 Preferences 写入和落盘失败的 Mock 测试。模拟器上实际收集了 Powder 的笔记和艾克校准器，组合成双世界稳定方案，进入协作工坊并到达第四结局。本轮修改后再次强制关闭并启动应用，结局 01、线索 7、线索卡 2 张及推论 1 条均恢复，见上方截图。[详细测试记录](docs/测试记录.md)。

## 课程交付

在学习通作业答案处同时填写**仓库完整 URL**和本人 GitHub 用户名 **yyy684**。评分标准规定缺少任一项，整个期末大作业记 0 分。
