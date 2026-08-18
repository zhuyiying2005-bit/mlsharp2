# MLSharp Interactive — Gaussian Memory

第一版互动网站原型：普通照片 → ML-Sharp/SHARP → Gaussian Splat → 手势控制。

## 已包含
- React + Vite + TypeScript
- JPG / PNG / WEBP 上传
- 沉浸式黑色界面
- MediaPipe Hand Landmarker
- 手掌左右移动控制旋转
- 捏合控制缩放
- ML-Sharp API 接口预留

## 启动
```bash
npm install
npm run dev
```

## 接入真实 ML-Sharp
`src/lib/mlsharp.ts` 预留：
`POST /api/generate-splat`
上传 `image`，返回：
```json
{"splatUrl":"https://example.com/scene.ply"}
```

当前页面在没有后端推理服务时使用原图作为预览，因此可以先验证上传与手势交互。下一步再接真实 SHARP/ML-Sharp 推理和 Gaussian Splat 渲染。
