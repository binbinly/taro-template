/**
 * Stylelint 配置文件
 *
 * 配置说明：
 * - 使用最新的 Stylelint 16.x 版本
 * - 集成 SCSS 支持和标准规则
 * - 与 Prettier 兼容，避免格式化冲突
 * - 针对小程序开发优化的样式规则
 * - 包含属性排序规则，提高代码可读性
 */

module.exports = {
  // 继承的配置
  extends: [
    'stylelint-config-standard-scss', // SCSS 标准配置
    'stylelint-config-prettier-scss', // 与 Prettier 兼容的 SCSS 配置
  ],

  // 插件
  plugins: [
    'stylelint-order', // 属性排序插件
    'stylelint-scss', // SCSS 插件
  ],

  // 规则配置
  rules: {
    // 基础规则
    'color-no-invalid-hex': true, // 禁止无效的十六进制颜色

    // 字体相关
    'font-family-name-quotes': 'always-where-recommended', // 字体名称引号
    'font-family-no-duplicate-names': true, // 禁止重复字体名称
    'font-family-no-missing-generic-family-keyword': true, // 需要通用字体族

    // 函数相关
    'function-calc-no-unspaced-operator': true, // calc 函数操作符空格
    'function-linear-gradient-no-nonstandard-direction': true, // 线性渐变方向
    'function-url-quotes': 'always', // URL 引号

    // 数值和单位
    'length-zero-no-unit': true, // 零长度不需要单位
    'unit-no-unknown': true, // 禁止未知单位

    // 属性相关
    'property-no-unknown': [true, {
      ignoreProperties: [
        // 小程序特有属性
        'rpx',
        // Taro 相关属性
        'taro-*',
      ],
    }],

    // 声明块相关
    'declaration-block-no-duplicate-properties': true, // 禁止重复属性
    'declaration-block-no-shorthand-property-overrides': true, // 禁止简写属性覆盖

    // 选择器相关
    'selector-pseudo-element-colon-notation': 'double', // 伪元素双冒号

    // 通用相关
    'no-empty-source': true, // 禁止空源码

    // SCSS 特定规则
    'scss/at-extend-no-missing-placeholder': true, // @extend 需要占位符
    'scss/at-function-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$', // 函数命名模式
    'scss/load-no-partial-leading-underscore': true, // 导入时不需要下划线
    'scss/at-import-partial-extension-disallowed-list': ['scss'], // 导入时不需要扩展名
    'scss/at-mixin-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$', // mixin 命名模式
    'scss/at-rule-no-unknown': true, // 禁止未知 at 规则
    'scss/dollar-variable-colon-space-after': 'always', // 变量冒号后空格
    'scss/dollar-variable-colon-space-before': 'never', // 变量冒号前无空格
    'scss/dollar-variable-pattern': '^[_]?[a-z]+([a-z0-9-]+[a-z0-9]+)?$', // 变量命名模式
    'scss/percent-placeholder-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$', // 占位符命名模式
    'scss/selector-no-redundant-nesting-selector': true, // 禁止冗余嵌套选择器

    // 属性排序
    'order/properties-order': [
      // 定位
      'position',
      'top',
      'right',
      'bottom',
      'left',
      'z-index',

      // 显示和可见性
      'display',
      'visibility',
      'float',
      'clear',
      'overflow',
      'overflow-x',
      'overflow-y',
      'clip',
      'zoom',

      // 盒模型
      'box-sizing',
      'margin',
      'margin-top',
      'margin-right',
      'margin-bottom',
      'margin-left',
      'padding',
      'padding-top',
      'padding-right',
      'padding-bottom',
      'padding-left',
      'width',
      'min-width',
      'max-width',
      'height',
      'min-height',
      'max-height',

      // 边框
      'border',
      'border-width',
      'border-style',
      'border-color',
      'border-top',
      'border-right',
      'border-bottom',
      'border-left',
      'border-radius',
      'outline',
      'box-shadow',

      // 背景
      'background',
      'background-color',
      'background-image',
      'background-repeat',
      'background-attachment',
      'background-position',
      'background-size',
      'background-clip',
      'background-origin',

      // 文本
      'color',
      'font',
      'font-family',
      'font-size',
      'font-weight',
      'font-style',
      'font-variant',
      'line-height',
      'letter-spacing',
      'text-align',
      'text-decoration',
      'text-indent',
      'text-shadow',
      'text-transform',
      'text-overflow',
      'white-space',
      'word-spacing',
      'word-wrap',
      'word-break',

      // 其他
      'opacity',
      'cursor',
      'transition',
      'transform',
      'animation',
    ],
  },

  // 忽略文件
  ignoreFiles: [
    'dist/**/*',
    'node_modules/**/*',
    'coverage/**/*',
    '**/*.min.css',
    '**/*.js',
    '**/*.ts',
    '**/*.tsx',
  ],
};
