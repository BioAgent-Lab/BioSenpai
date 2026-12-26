<div align="center">

<img src="docs/images/logo.png" width="88" alt="BioSenpai 师姐桌宠">

# BioSenpai · 本地科研工作台

从实验数据到论文组图，在自己的电脑上完成。

**正式版 V1.0.0**　｜　Windows 10 / 11（64 位）　｜　简体中文

[![点击下载标准安装版，约 82 MB](docs/images/download.png)](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-V1.0.0-Standard-Setup-x64.exe)

[直接下载标准版](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-V1.0.0-Standard-Setup-x64.exe)　 · 　[新手图文指南](docs/上手指南.md)　 · 　[可信度报告](docs/可信度报告.md)

</div>

> **第一次用？只下载上面的标准版就行。** 用电脑打开，双击下载的文件，点击「开始安装」。无需自己安装 Python，也不用先申请模型密钥。请预留 2 GB 空间，系统需具备 .NET Framework 4.8。
>
> 本版程序暂未签名。请认准 **BioAgent-Lab/BioSenpai**，先[核对文件校验值](docs/可信度报告.md#核对下载文件)。遇到系统拦截，请保留防护并联系管理员。

<details>
<summary><b>实验室电脑无法联网，或者只想解压试用？点这里选其他版本</b></summary>

| 适合情况 | 只选一个文件 | 有什么区别 |
| --- | --- | --- |
| 日常使用 | [标准安装版 · 约 82 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-V1.0.0-Standard-Setup-x64.exe) | 缺少 WebView2 时联网补装 |
| 网络受限 | [完整离线安装版 · 约 361 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-V1.0.0-Setup-x64.exe) | 内含微软 WebView2 离线安装组件 |
| 临时体验 | [便携版 · 约 79 MiB](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-V1.0.0-Win64.zip) | 先全部解压到可写目录，再运行 BioSenpai.exe |

三个版本的工作台功能相同。便携版的项目和模型设置与安装版分开保存。GitHub 自动生成的「Source code」压缩包只包含文档，不能用来安装。

</details>

## 第一次打开，试试这三个动作

1. 在首页点 **新建项目**，起名「练习」。在「开始实验」里找到 **BCA**。
2. 点右上角 **载入教学示例**，再点 **3 标准曲线**。看到曲线和「可报告 / 总样品 5 / 6」就说明示例已算完。
3. 点击图上方的 **PNG 300** 保存第一张图。查看超范围的样品时，先看提示，再判断是否能报告。

![首页从开始实验区域进入 BCA，右上角可打开 Bio Agent](docs/images/home.png)

## 能做什么

| 想做的事 | 从这里开始 |
| --- | --- |
| 整理原图、表格和分析记录 | 「项目文件」识别到支持的文件后，核对目标模块和分组再导入 |
| 检查定量结果 | 在 BCA、划痕、RT-qPCR 等模块中检查曲线、异常提示和统计单位 |
| 拼一张论文图 | 在「论文多图排版画板」组合多个面板，检查图例与坐标后导出 |
| 复盘项目进展 | 打开 Bio Agent，先用本机工具。需要模型时，逐次核对预览再授权发送 |

![教学数据的标准曲线，右侧图例区分待测样品与超范围孔](docs/images/curve.png)

<details>
<summary><b>展开看论文组图和 Bio Agent 界面</b></summary>

**多图排版** · 左侧选择素材，中间调整面板，右侧设置图版参数。

![四个合成图板组成的论文排版示例](docs/images/composer.png)

**本机助手** · 先看输入框旁的模式提示，未配置外部模型时也可以用本机工具。

![Bio Agent 右侧栏与本机执行按钮](docs/images/agent.png)

</details>

## 数据会发到哪里

本地计算可以离线使用。模型和联网检索为可选功能。模型请求可能包含问题、历史消息、项目摘要和所选文字。只处理已获授权且完成脱敏的内容。**不要在公开反馈中贴原图、项目文件、个人路径或密钥。**

本工具用于科研与教学。合成示例的验证范围、已知限制和发布文件校验方法见[可信度报告](docs/可信度报告.md)。请人工核对后再引用结果。

[下载图文指南 PDF](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-Guide-zh-CN.pdf)　·　[下载可信度报告 PDF](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/BioSenpai-Validation-zh-CN.pdf)　·　[文件校验值](https://github.com/BioAgent-Lab/BioSenpai/releases/download/v1.0.0/SHA256.txt)　·　[查看全部发布文件](https://github.com/BioAgent-Lab/BioSenpai/releases/tag/v1.0.0)
