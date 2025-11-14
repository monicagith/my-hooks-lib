import { defineConfig } from 'dumi';

export default defineConfig({
  title: 'My Hooks Library',
  mode: 'site',
  favicon: '/favicon.ico',
  logo: '/logo.png',
  outputPath: 'docs-dist',
  resolve: {
    includes: ['docs', 'src'],
  },
  alias: {
    '@': '/src', // 配置别名，方便引入
  },
  themeConfig: {
    carrier: 'my-hooks-lib',
    hd: true,
  },
  exportStatic: {}, // 生成静态HTML
  nodeModulesTransform: {
    type: 'none',
    exclude: [],
  },
});