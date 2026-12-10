# WENDY 作品集网页

## 本地预览

在包含 `package.json` 的 `wendy-portfolio` 文件夹中打开终端，运行：

```bash
npm install
npm run dev
```

在浏览器打开终端显示的本地地址。修改 `src/App.tsx` 或 `src/index.css` 后保存，浏览器会自动更新。

## 项目案例

- 社交软件：点击“社交软件”卡片或“了解更多”，进入 `/#/projects/social-software`，查看 18 张案例图片。
- 网页项目：点击“网页项目”卡片或“了解更多”，进入 `/#/projects/matrix-power`，查看 Matrix Power 完整案例。
- 链淘后台管理平台：点击“网页项目”卡片内的独立入口，进入 `/#/projects/liantao-admin`，查看上传的 1440×13430px 完整案例长图。原图位于 `public/assets/liantao/portfolio.png`。
- Matrix Power 的 4 张原图位于 `public/assets/matrix-power/`，按 Frame 2、3、4、5 顺序显示，保持原尺寸比例。
- 网页案例支持章节定位、点击查看原图，以及顶部和底部返回“项目经历”。

## 生产构建

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`。项目原有视频、卡片图标和在线字体需要联网加载；Matrix Power 和社交软件案例图片随项目一起提供。
