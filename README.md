![BioSenpai · Redox BioMed Senpai · 你的桌面科研师姐](docs/brand/product.png)

<div align="center">

**Redox BioMed Senpai** · 实验分析、科研绘图与课题管理<br>
V2.0.0 正式版 · Windows 10 / 11 64 位 · 简体中文

[![下载 BioSenpai 标准安装版，约 82 MiB](docs/images/download.png)](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-V2.0.0-Standard-Setup-x64.exe)

[直接下载标准版](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-V2.0.0-Standard-Setup-x64.exe)　 · 　[中文下载页](https://bioagent-lab.github.io/BioSenpai/?utm_source=github)　 · 　[看 28 秒演示](https://bioagent-lab.github.io/BioSenpai/?utm_source=github#demo)　 · 　[图文指南](docs/上手指南.md)　 · 　[可信度报告](docs/可信度报告.md)

[BioAgent Lab](https://github.com/BioAgent-Lab) 出品　 · 　由 [@renliangll](https://github.com/renliangll) 和 [@GivingupCoke](https://github.com/GivingupCoke) 共同开发。

</div>

> **第一次用，下载标准版这一个文件就够了。** 在 Windows 电脑上双击安装包，点击「开始安装」。请预留 2 GB 空间，系统需具备 .NET Framework 4.8。无需自己安装 Python，本机分析也不用模型密钥。
>
> 本版程序尚未签名。请认准 **BioAgent-Lab/BioSenpai** 并[核对文件校验值](docs/可信度报告.md#核对下载文件)。遇到系统拦截请保留防护，联系管理员。

<details>
<summary><b>离线安装、免安装试用或下载 PDF</b></summary>

| 适合情况 | 选一个下载 | 如何使用 |
| --- | --- | --- |
| 日常使用 | [标准安装版 · 约 82 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-V2.0.0-Standard-Setup-x64.exe) | 仅在缺少 WebView2 时联网补装组件 |
| 电脑不能联网 | [完整离线安装版 · 约 362 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-V2.0.0-Setup-x64.exe) | 自带 WebView2 离线安装组件 |
| 先试试看 | [便携版 · 约 79 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-V2.0.0-Win64.zip) | 全部解压到可写目录，再运行 BioSenpai.exe |

三个版本的工作台功能相同。便携版与安装版分别保存项目和模型设置。GitHub 自动生成的「Source code」压缩包是本仓库的快照，不能用来安装。

[图文指南 PDF](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-Guide-zh-CN.pdf)　 · 　[可信度报告 PDF](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/BioSenpai-Validation-zh-CN.pdf)　 · 　[SHA-256 清单](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v2.0.0/SHA256.txt)　 · 　[全部发布文件](https://github.com/BioAgent-Lab/BioSenpai/releases/tag/v2.0.0)

</details>

**从 1.0 升级**　请先从托盘退出并备份数据。安装版沿用原数据目录，便携版请参考[升级说明](docs/上手指南.md#升级或更换电脑)。[查看 2.0 更新](docs/更新日志.md)

## 先用教学示例做一张图

1. 在首页点 **新建项目**，起名「练习」。在「开始实验」里找到 **BCA**。
2. 点右上角的 **载入教学示例**，再点 **3 标准曲线**。对照界面的「可报告 / 总样品 5 / 6」，看看哪个样品超出了范围。
3. 在图上方选择 **PNG 300 dpi**，点 **下载图版** 保存第一张图。图上的数值和提示可以对照[示例复核说明](docs/可信度报告.md#用内置示例复核结果)检查。

![BioSenpai 首页，从开始实验区域进入 BCA，右上角可打开 Bio Agent](docs/images/home.png)

## Bio Agent 怎么帮你梳理进度

试着问它「对照更正记录，哪些结论要改？哪些任务还没做完？请标明依据。」

在合成课题联调中，旧稿把两组都记为缩小。补充更正记录后，模型区分了面积扩大与缩小，也把排期中的读板留在了待办里。缺少组别对应信息时，需要先补齐依据。具体表现和局限见[联调记录](docs/可信度报告.md#bio-agent-与研究进度)。

![合成交接示意，核对修订前后的结论与任务状态](docs/media/agent.gif)

**本机工具**可以直接使用。选择外部模型后，问题、历史消息、项目摘要和资料片段可能发给服务商。请先检查项目权限和当前服务，普通对话按回车即可发送。模型不能仅凭摘要看见原图，重要结论仍需人工复核。

## 从项目文件到论文图版

「项目文件」识别到支持的原图或表格后，核对目标模块与分组，再送入对应的实验模块。下面的动图使用合成材料演示功能，[也可以连起来看](https://bioagent-lab.github.io/BioSenpai/?utm_source=github#demo)。

| 选取 WB 条带，检查预览 | 调整图表配色 |
| :---: | :---: |
| ![框选条带并预览](docs/media/wb.gif) | ![切换配色方案、修改单组颜色](docs/media/palette.gif) |
| **把四个面板排在同一张画板上** | **让师姐桌宠帮你选午饭** |
| ![四联图排版示意](docs/media/figure.gif) | ![师姐桌宠的今日菜单](docs/media/pet.gif) |

<details>
<summary><b>看工作台截图 · 标准曲线、论文多图排版和助手侧栏</b></summary>

![标准曲线，图例区分待测样品与超范围孔](docs/images/curve.png)

![论文多图排版画板与四个合成面板](docs/images/composer.png)

![Bio Agent 本机工具界面](docs/images/agent.png)

</details>

## 隐私、反馈与后续版本

- **本地与联网**　无需联网即可完成本地计算与绘图。没有外发授权的资料请勿用于外部模型和联网检索。[了解数据去向与备份](docs/隐私与使用说明.md)
- **反馈公开可见**　请用教学示例描述点击顺序与现象，勿附实验原图、课题文件、个人路径、日志或密钥。[报告问题](https://github.com/BioAgent-Lab/BioSenpai/issues/new?template=bug.yml) · [提出建议](https://github.com/BioAgent-Lab/BioSenpai/issues/new?template=feature.yml)
- **关注版本变化**　[更新日志](docs/更新日志.md) · [开发计划](docs/开发计划.md) · [查看已有反馈](https://github.com/BioAgent-Lab/BioSenpai/issues)

本仓库用于发布软件、演示和中文文档，不提供应用源码。可信度报告为开发组自测，列出了复核方法与适用范围。请在科研与教学中结合原始记录核对结果。
