# Windows 事件单前台调度台 (`win-incident-stage`)

基于 Electron 的 Windows 全局置顶悬浮桌面工具，视觉与交互参考 **iPadOS 前台调度（Stage Manager）**：右侧 3D 透视缩略卡片列实时预览待处理事件单，点击任一单据滑出至前台悬浮磨砂卡片进行编辑，并与 **DSH 插件 (`dsh-plugin-incident-drawer`)** 及 **Chrome 扩展 (`chrome-incident-drawer`)** 实时共享同一份配置文件与本地 Excel（`.xlsx`）。

---

## 一、功能特性

- **iPadOS 前台调度（Stage Manager）3D 交互**：
  - **右侧 3D 缩略列表**：屏幕右边缘纵向排列最多 10 张带 3D 透视倾斜与毛玻璃质感的缩略卡（左下角附带状态角标，内部显示精简单号 + 首字段摘要预览）。
  - **悬停聚焦**：鼠标移上右侧某张卡片时平滑扶正并向左探出，展示完整事件单号与两行摘要预览。
  - **前台调度卡片**：点击任意缩略卡后在屏幕中右区域浮现立体玻璃编辑大卡（左边缘支持手动拖拽调宽 `300px–540px`），切换另一张单据时自动平滑替换前台卡片。
- **macOS 红绿灯自定义键盘快捷键**：
  - 顶部状态按钮下方左对齐排列分离式红、黄、绿 3 颗 macOS 快捷圆点，悬停顶部状态区或圆点时展开图标与功能提示，右键任意圆点可直达快捷键配置；默认绑定 `Win+Shift+S` 区域截屏、`Win+D` 显示桌面、`Win+V` 剪贴板历史，支持录制任意组合键或绑定网址 / 本地文件 / 设置 / 待办 / 刷新 / 收起。
- **KuroCat 开源桌宠（MIT）& 双猫换班交接动画 & 全息前景待办卡片**：
  - 集成开源 [KuroCat](https://github.com/qianyiai/KuroCat) 纯 Canvas 2D 桌宠引擎，实时镜像全 65% 机械键盘 `keyDown/keyUp` 按键、鼠标点击与全屏视线跟随（键盘主题随浅色/深色自动切换）。
  - 内置 6 只猫猫（`小黑猫`、`布偶猫`、`大橘猫`、`三花猫`、`奶牛猫`、`暹罗猫`），**右键点击小猫或在设置中切换皮肤时**会在键盘上方播放原版 5 秒双猫走动换班交接动画，播完自动释放素材缓存。
  - 小猫上方直接嵌入一张带有**科幻全息投影质感**的 3D 待办小卡片（显示当前待办条文，按设定间隔自动轮播）；**左键点击小卡或小猫**即可在前台滑出透明全息待办屏幕，支持增删、勾选完成及置顶展示。
- **琉璃光弧悬浮球音乐播放器（动态液态水位 + 网页音乐内嵌登录）**：
  - 最右下角悬浮一颗高光琉璃光弧水滴球，球内彩光水平线以动态液态双层波浪流动；鼠标悬停在球体上**上下滑动滚轮**可实时调节音量并同步抬高/降低水位高度。
  - **支持 3 种播放源**（右键球体或到设置「表格与挂件」切换）：① **网页音乐网站**（内置独立持久化登录窗口，支持登录任意音乐网站后关闭窗口隐藏至球体后台静默播放，自动同步歌名、专辑封面、切歌与音量）；② **本地音乐文件夹**；③ **Windows 系统媒体控制 (SMTC)**。关闭小猫或播放器开关时**立即释放对应监听与后台进程，零额外性能消耗**。
- **空白区域完全鼠标穿透**：
  - 除可见卡片、控制条、快捷点、小猫与球形播放器外，屏幕其余所有区域点击、滚轮和键盘事件**直接穿透给底层的微信、浏览器、IDE 或 Excel**。
- **三端实时共享同一份 Excel & 联动分类 / 工作日 SLA 角标**：
  - 共用 `$DSH_HOME/incident-drawer-config.json`（未设置 `DSH_HOME` 时为 `~/.dsh/incident-drawer-config.json`）。
  - 动态读取 Excel 第 1 行字段名，前台卡片将**「服务分类」与「服务子分类」合并在一行联动下拉选择**（支持工作簿内 `服务分类字典` 工作表自定义二级分类）。
  - 缩略卡左下角编号角标及大卡状态点会自动读取 **`SLA 到期时间`**，**仅统计工作日 08:30–18:00 剩余工时**（自动跳过下班与周末）：`< 4h` 显示**红色**、`4–8h` 显示**黄色**、`> 8h` 显示**绿色**；鼠标悬停卡片时角标旁会直接显示剩余工时（如 `2.2h` / `超时`），前台大卡的 `SLA 到期时间` 字段旁也会显示实时 `工作剩余 X.Xh` 状态标签（每 60 秒自动刷新）。
  - 当天在 Excel 中新建今日日期工作表（如 `20261201`）后，直接点击顶部 **`↻`** 刷新按钮即可立即切换至今日工作表，**无需重启软件**（三端同步支持）。

---

## 二、安装与启动方式

### 方式 1：绿色便携版（推荐公司内网从 GitHub 拉取后免环境部署）

项目内置了完整 Electron 运行时分卷 [portable-parts/](portable-parts/)（`win-incident-stage-portable.zip.001` 45 MB / `.002` 45 MB / `.003` 27.38 MB，均低于 GitHub 50 MB 警告线，并附带 `win-incident-stage-portable.sha256` 校验文件），**完全不依赖 Node.js / npm / pip，也不写注册表**：

1. **一键联动解压**：从 GitHub 拉取仓库后，进入 `win-incident-stage\portable-parts\`，**直接双击 [portable-parts/unpack-portable.bat](portable-parts/unpack-portable.bat)**（内置调用 Windows 自带 `copy /b` 与 `tar.exe`，无需安装 7-Zip/WinRAR；若本机已装 7-Zip / Bandizip，也可直接右键解压 `win-incident-stage-portable.zip.001` 到 `..\release\win-incident-stage-portable\`）。
2. **启动桌面端**：解压完成后，直接双击 `release\win-incident-stage-portable\IncidentStage.exe`（或根目录的 [start-desktop-silent.vbs](start-desktop-silent.vbs) / [start-desktop.bat](start-desktop.bat)；其中 `start-desktop.bat` 也支持通过参数或 `DSH_ELECTRON_EXE` 环境变量指定外部 `electron.exe` 作为兜底）。
3. **模板与启动效果**：解压目录自带 9 列模板 `incidents-template.xlsx`；启动后屏幕右边缘即出现 3D 缩略卡片与 KuroCat 桌宠，Windows 右下角系统托盘也会出现蓝白调度图标。

### 方式 2：开发/源码目录启动

```bash
npm install
npm run build
npm start
```

或直接双击项目根目录的 [start-desktop-silent.vbs](start-desktop-silent.vbs)（静默无黑框启动）或 [start-desktop.bat](start-desktop.bat)。

### 重新打包绿色便携版

```bash
npm run typecheck
npm run build
npm test
npm run pack:portable
```

打包产物输出在 `release/win-incident-stage-portable/IncidentStage.exe`。

---

## 三、使用方式

1. **绑定共享 Excel 与开关桌面挂件**：点击顶部控制条 **`⚙`**（或右键系统托盘图标）打开设置，可切换「表格与挂件」「红绿灯快捷」「待办提醒」三个分页，分别配置共享 `.xlsx`、开关小猫/播放器、自定义 3 颗快捷圆点动作以及管理每小时轮播的待办清单。
2. **编辑事件单、超链接跳转与当日工作表刷新**：
   - 悬停右侧 3D 缩略卡预览单号、摘要与 SLA 剩余工时，点击即可调度至前台大卡编辑；
   - 点击前台卡右上角 **`打开`** 跳转到第 1 列超链接，失焦自动写回并带外部更新防覆盖提醒；
   - 当日在 Excel 新建今日日期工作表后，点顶部 **`↻`** 刷新按钮即可立即切换至今日工作表。
3. **KuroCat 桌宠与球形播放器**：
   - 右下角 KuroCat 桌宠实时随全局键鼠互动，上方悬浮全息待办小卡；**左键点击小卡或小猫**在前台展开透明全息待办屏幕（支持增删、勾选与置顶展示），**右键点击小猫**可轮流切换 6 只内置猫猫并播放 5 秒双猫交接动画（也可在设置「表格与挂件」直接下拉选择皮肤）；
   - 鼠标悬停最右下角的琉璃光弧悬浮球，球体平滑放大并绽放黑洞光晕，左侧出现上一首、右侧出现下一首按键；**滚轮上滑/下滑实时调音量与水位**，左键播放/暂停，右键可打开「网页音乐登录窗口」、选择本地音乐目录或切换系统媒体 SMTC。
4. **快速隐藏/呼出**：按全局快捷键 **`Alt + Shift + E`**、点击顶部 **`»`** 或左键单击右下角系统托盘图标即可贴边收起/恢复（贴边隐藏后也会自动暂停小猫与播放器监听）。

---

## 四、Excel 表格格式与模板约定

项目根目录已提供标准 9 列模板文件 [incidents-template.xlsx](incidents-template.xlsx)（也可在设置弹窗点击「生成示例表」一键生成），可直接复制并填入自己的工单数据。

- **工作表命名**：按日期命名（推荐 `YYYYMMDD`，如 `20261128`，兼容 `YYYY-MM-DD` / `YYYY.MM.DD`），启动时自动匹配当日工作表；每次加载第 2–11 行共 **前 10 条非空数据**，第 12 行及之后的数据在写回时完整原样保留。
- **标准 9 列字段（第 1 行表头）**：

| 列 | 表头名称 | 说明 |
| --- | --- | --- |
| A | `事件单号` | **只读**，支持 Excel 原生超链接、`=HYPERLINK("url","文本")` 或纯 `http(s)://` 链接 |
| B | `标题` | 显示在右侧缩略卡摘要首行 |
| C | `问题描述` | 多行文本 |
| D | `服务分类` | 一级分类下拉（前台卡片与「服务子分类」合并在同一行展示） |
| E | `服务子分类` | 二级联动下拉（模板内已通过 `=INDIRECT(D2)` 联动，修改一级分类时自动重置不匹配子项） |
| F | `解决方案：` | 多行文本 |
| G | `SLA 到期时间` | `YYYY-MM-DD HH:mm` 格式（如 `2026-11-30 10:18`）；表头含 `SLA` 或 `到期时间` 即自动计算周一至周五 `08:30–18:00` 剩余工时（`<4h` 红、`4–8h` 黄、`>8h` 绿） |
| H | `提单人` | 短文本 |
| I | `处理群组（welink群）` | 短文本 |

- **联动字典工作表 `服务分类字典`**：
  - 该工作表在客户端工作表下拉列表中**自动隐藏**，仅用于驱动「服务分类 / 服务子分类」联动选项；
  - 第 1 行为一级分类名称（若需在 Excel 内直接使用 `=INDIRECT(...)` 下拉，需同步为对应列区域创建 Excel 名称管理器定义），第 2 行起为各分类对应的二级子分类；
  - 模板内置 4 组分类（每组 3 个子分类）：`基础架构`、`应用系统`、`中间件与数据`、`发布与运维`，直接在表格中修改该工作表即可同步生效到三端。

---

## 五、目录结构

```text
win-incident-stage/
├── start-desktop.bat         # 便携启动脚本（优先启动 IncidentStage.exe，支持外部 Electron 兜底）
├── start-desktop-silent.vbs  # 无黑框静默启动脚本
├── incidents-template.xlsx   # 标准 9 列事件单 Excel 模板（含服务分类字典）
├── portable-parts/           # GitHub 内网免环境分卷包（每卷 ≤45 MB + unpack-portable.bat + .sha256）
├── assets/                   # 托盘与窗口图标
├── dist-app/                 # 预编译好的 Electron 主进程、media-helper.ps1、handover-art 与渲染器产物
├── sample/incidents.xlsx     # 兜底示例 Excel（与根目录模板一致）
├── scripts/
│   ├── build.mjs             # esbuild 构建、media-helper/handover-art 复制与图标生成
│   ├── pack-portable.mjs     # 打包离线绿色版 IncidentStage.exe（含 koffi win32 扩展与模板）
│   └── test-stage.mjs        # 三端 Excel 共享同步、跨日刷新与构建产物测试
└── src/
    ├── shared/
    │   ├── types.ts          # IPC、快捷圆点、待办、媒体与输入状态类型契约
    │   └── sla.ts            # 工作日 08:30–18:00 SLA 工时计算与红/黄/绿分级
    ├── main/                 # Electron 主进程、Win32/输入监听、SMTC/网页音乐后台、Excel 引擎与托盘
    └── renderer/             # Stage Manager 3D 界面、动态液态水位球形播放器及 kurocat/ 桌宠交接引擎
```
