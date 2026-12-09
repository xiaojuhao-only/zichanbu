# 资产簿（H5）

记录资产、负债和净资产走势的手机网页应用。纯前端，不用编译，数据只存在本机浏览器（localStorage）。

## 文件
- `index.html`：页面入口
- `style.css`：样式
- `app.js`：全部逻辑（账户、余额历史、走势图、备份）
- `sw.js`、`manifest.webmanifest`、`icon-*.png`：添加到主屏幕和离线使用

## 本地预览
在本文件夹运行：

```bash
python3 -m http.server 8770
```

然后用浏览器打开 http://localhost:8770 。

## 放到手机上用
需要一个 HTTPS 网址（任选一个免费静态托管：GitHub Pages、Cloudflare Pages、Vercel），把本文件夹里的文件原样上传。
用 iPhone 的 Safari 打开网址，点「分享 → 添加到主屏幕」。

## 数据说明
- 每个账户每天只保留一条余额记录；某一天的净资产 = 各账户在当天及之前最近一次的余额（资产相加、负债相减）。
- 关闭「计入净资产」的账户不算进总额和走势图。
- 清除 Safari 网站数据或换手机会丢数据，记得在「更多」里定期导出备份。
