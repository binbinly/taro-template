import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import importPlugin from 'eslint-plugin-import';
import prettier from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

/**
 * ESLint 9.x Flat Config for Taro React TypeScript Project
 *
 * 配置说明：
 * - 使用最新的 ESLint 9.x flat config 格式
 * - 集成 TypeScript、React、Taro 相关规则
 * - 包含代码质量、最佳实践、可访问性规则
 * - 与 Prettier 集成，避免格式化冲突
 * - 针对小程序开发优化规则配置
 */

export default [
  // 基础 JavaScript 推荐规则
  js.configs.recommended,

  // 忽略文件配置
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'coverage/**',
      '*.min.js',
      'babel.config.js',
      'jest.config.ts',
      'config/**/*.js',
    ],
  },

  // TypeScript 和 React 文件配置
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
        project: './tsconfig.json',
      },
      globals: {
        // Taro 全局变量
        Taro: 'readonly',
        wx: 'readonly',
        my: 'readonly',
        swan: 'readonly',
        tt: 'readonly',
        qq: 'readonly',
        jd: 'readonly',
        // 小程序环境变量
        getCurrentPages: 'readonly',
        getApp: 'readonly',
        // Node.js 环境变量
        process: 'readonly',
        global: 'readonly',
        // 浏览器环境变量
        window: 'readonly',
        document: 'readonly',
        console: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': typescript,
      react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      prettier,
    },
    rules: {
      // Prettier 集成
      'prettier/prettier': 'error',

      // TypeScript 规则
      '@typescript-eslint/no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/ban-ts-comment': 'warn',
      '@typescript-eslint/consistent-type-imports': ['error', {
        prefer: 'type-imports',
        disallowTypeAnnotations: false,
      }],

      // React 规则
      'react/react-in-jsx-scope': 'off', // React 17+ 不需要导入 React
      'react/prop-types': 'off', // 使用 TypeScript 进行类型检查
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'error',
      'react/jsx-key': 'error',
      'react/jsx-no-duplicate-props': 'error',
      'react/jsx-no-undef': 'error',
      'react/no-children-prop': 'error',
      'react/no-danger-with-children': 'error',
      'react/no-deprecated': 'warn',
      'react/no-direct-mutation-state': 'error',
      'react/no-find-dom-node': 'error',
      'react/no-is-mounted': 'error',
      'react/no-render-return-value': 'error',
      'react/no-string-refs': 'error',
      'react/no-unescaped-entities': 'error',
      'react/no-unknown-property': 'error',
      'react/require-render-return': 'error',
      'react/self-closing-comp': 'error',

      // React Hooks 规则
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // 可访问性规则（适度配置，避免小程序开发中的误报）
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/anchor-has-content': 'off', // 小程序中可能不适用
      'jsx-a11y/click-events-have-key-events': 'off', // 小程序触摸事件
      'jsx-a11y/no-static-element-interactions': 'off', // 小程序组件特性

      // Import 规则
      'import/order': ['error', {
        groups: [
          'builtin',
          'external',
          'internal',
          'parent',
          'sibling',
          'index',
        ],
        'newlines-between': 'always',
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
      }],
      'import/no-unresolved': 'off', // Taro 路径解析可能有问题
      'import/no-duplicates': 'off', // 暂时关闭，避免解析器问题
      'import/no-unused-modules': 'off', // 暂时关闭，避免解析器问题

      // 通用代码质量规则
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-alert': 'warn',
      'no-var': 'error',
      'prefer-const': 'error',
      'no-unused-vars': 'off', // 使用 TypeScript 版本
      'no-undef': 'off', // TypeScript 处理
      'eqeqeq': ['error', 'always'],
      'curly': ['error', 'all'],
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-script-url': 'error',
      'no-sequences': 'error',
      'no-throw-literal': 'error',
      'no-useless-concat': 'error',
      'no-void': 'error',
      'radix': 'error',
      'yoda': 'error',

      // 小程序特定规则
      'no-restricted-globals': ['error',
        'window',
        'document',
        'localStorage',
        'sessionStorage'
      ],
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // 测试文件特殊配置
  {
    files: ['**/*.test.{ts,tsx,js,jsx}', '**/__tests__/**/*.{ts,tsx,js,jsx}'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'no-console': 'off',
    },
  },

  // 配置文件特殊配置
  {
    files: ['config/**/*.{ts,js}', '*.config.{ts,js}'],
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'no-console': 'off',
    },
  },

  // Prettier 配置（必须放在最后）
  prettierConfig,
];
