/**
 * Prettier 配置文件
 * 
 * 配置说明：
 * - 统一的代码格式化规则
 * - 与 ESLint 兼容，避免冲突
 * - 适配 TypeScript、JSX、SCSS 等文件类型
 * - 针对团队协作优化的格式化选项
 */

module.exports = {
  // 基础格式化选项
  printWidth: 100, // 每行最大字符数，适合现代显示器
  tabWidth: 2, // 缩进空格数
  useTabs: false, // 使用空格而不是制表符
  semi: true, // 语句末尾添加分号
  singleQuote: true, // 使用单引号
  quoteProps: 'as-needed', // 仅在需要时为对象属性添加引号
  
  // JSX 相关配置
  jsxSingleQuote: true, // JSX 中使用单引号
  jsxBracketSameLine: false, // JSX 标签的右括号另起一行
  
  // 尾随逗号配置
  trailingComma: 'es5', // 在 ES5 有效的地方添加尾随逗号
  
  // 括号和空格配置
  bracketSpacing: true, // 对象字面量的括号间添加空格
  bracketSameLine: false, // 多行元素的 > 放在下一行
  arrowParens: 'avoid', // 箭头函数参数只有一个时省略括号
  
  // 换行符配置
  endOfLine: 'lf', // 使用 LF 换行符（Unix 风格）
  
  // 嵌入代码格式化
  embeddedLanguageFormatting: 'auto',
  
  // HTML 相关配置
  htmlWhitespaceSensitivity: 'css',
  
  // 插件配置
  plugins: [],
  
  // 文件特定覆盖配置
  overrides: [
    // JSON 文件配置
    {
      files: '*.json',
      options: {
        printWidth: 80,
        tabWidth: 2,
      },
    },
    // Markdown 文件配置
    {
      files: '*.md',
      options: {
        printWidth: 80,
        proseWrap: 'preserve',
        tabWidth: 2,
      },
    },
    // SCSS/CSS 文件配置
    {
      files: ['*.scss', '*.css', '*.less'],
      options: {
        printWidth: 100,
        tabWidth: 2,
        singleQuote: false, // CSS 中使用双引号
      },
    },
    // TypeScript 配置文件
    {
      files: ['tsconfig.json', 'tsconfig.*.json'],
      options: {
        printWidth: 80,
        tabWidth: 2,
        trailingComma: 'none',
      },
    },
    // 小程序配置文件
    {
      files: ['project.config.json', '*.config.json'],
      options: {
        printWidth: 80,
        tabWidth: 2,
        trailingComma: 'none',
      },
    },
  ],
};
