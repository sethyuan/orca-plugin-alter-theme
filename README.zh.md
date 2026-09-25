# 另类主题（Alternative Theme）

[English](./README.md) | **中文**

一个 [虎鲸笔记](https://github.com/sethyuan/orca-note) 插件，为内置的行内元素与标题提供若干另类样式。每种样式都是可选的，可独立开关，按需启用即可。

## 功能特性

| 设置项       | 作用                                     |
| ------------ | ---------------------------------------- |
| **行内引用** | 行内引用的另类样式。                     |
| **行内代码** | 行内代码的另类样式。                     |
| **标题**     | 另类的标题字号、悬停级别标记与章节间距。 |

## 安装

可通过插件市场安装本插件，也可手动安装：

1. 从 [releases 页面](https://github.com/sethyuan/orca-plugin-alter-theme/releases) 下载 zip 文件，解压到虎鲸笔记的 `plugins` 目录。
2. 启动/重启虎鲸笔记。
3. 打开 **设置 → 插件**，找到 **alter-themes**，启用即可。

## 开发环境搭建

1. 将本项目文件夹放入虎鲸笔记的 `plugins` 目录（虎鲸笔记的目录位于用户文档目录下，例如 `/Users/username/Documents/orca` 或 `C:\Users\username\Documents\orca`）。
2. 在项目根目录执行 `pnpm install`，然后执行 `pnpm build`。
3. 启动/重启虎鲸笔记，在 **设置 → 插件** 中启用该插件。
