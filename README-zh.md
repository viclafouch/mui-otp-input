<div align="center">
<h1>MUI OTP 输入</h1>
  <p>为 React 库 <a href="https://mui.com/">MUI</a> 设计的 OTP 输入组件</p>
</div>
<div align="center">

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/viclafouch/mui-otp-input/blob/main/LICENSE)
![ts](https://badgen.net/badge/Built%20With/TypeScript/blue)
[![npm](https://img.shields.io/npm/v/mui-one-time-password-input)](https://www.npmjs.com/package/mui-one-time-password-input)

<div align="center">
  <img src="https://github.com/viclafouch/mui-otp-input/blob/main/mui-otp-input.gif" width="100%" alt="MUI OTP Input Demo" />
</div>

</div>

## 安装

```bash
// 使用 npm
npm install mui-one-time-password-input

// 使用 yarn
yarn add mui-one-time-password-input

// 使用 pnpm
pnpm add mui-one-time-password-input
```

## 使用方法

```jsx
import React from 'react'
import { MuiOtpInput } from 'mui-one-time-password-input'

const MyComponent = () => {
  const [otp, setOtp] = React.useState('')

  const handleChange = (newValue) => {
    setOtp(newValue)
  }

  return (
    <MuiOtpInput value={otp} onChange={handleChange} />
  )
}
```

## Next.js 集成

了解如何在 [Next.js](https://nextjs.org/) 中使用 MUI OTP Input。

在 Next.js 项目中安装 `MUI OTP Input` 后，需要先转译它，因为它是一个 ESM 包。

```js
// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['mui-one-time-password-input'],
  // 你的配置
}

export default nextConfig
```

## [文档](https://viclafouch.github.io/mui-otp-input/)

## 更新日志

前往 [Github Releases](https://github.com/viclafouch/mui-otp-input/releases)

## TypeScript

这个库附带 TypeScript "类型定义"。如果你发现任何 bug，请创建 issue。

### 🐛 Bug 报告

请为 bug、缺失文档或意外行为提交 issue。

### 💡 功能请求

请提交 issue 来建议新功能。通过添加 👍 表情来投票支持功能请求。

## 许可证

MIT

---

> 项目地址：[viclafouch/mui-otp-input](https://github.com/viclafouch/mui-otp-input)
> npm 包：[mui-one-time-password-input](https://www.npmjs.com/package/mui-one-time-password-input)
