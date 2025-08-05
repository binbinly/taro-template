/**
 * 全局类型声明文件
 *
 * 包含项目中使用的全局类型定义
 * 适用于 Taro 小程序开发环境
 */

/// <reference types="@tarojs/taro" />

// 小程序全局变量类型声明
declare global {
  // Taro 全局变量
  const Taro: typeof import('@tarojs/taro');

  // 微信小程序 API
  const wx: WechatMiniprogram.Wx;

  // 支付宝小程序 API
  const my: any;

  // 百度小程序 API
  const swan: any;

  // 字节跳动小程序 API
  const tt: any;

  // QQ 小程序 API
  const qq: any;

  // 京东小程序 API
  const jd: any;

  // 小程序环境变量
  const getCurrentPages: () => any[];
  const getApp: () => any;
}

// 模块声明
declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '*.webp' {
  const content: string;
  export default content;
}

declare module '*.scss' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.css' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.less' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.sass' {
  const content: Record<string, string>;
  export default content;
}

declare module '*.styl' {
  const content: Record<string, string>;
  export default content;
}

// Taro UI 类型补充
declare module 'taro-ui' {
  export * from 'taro-ui/types/index';
}

declare namespace NodeJS {
  interface ProcessEnv {
    /** NODE 内置环境变量, 会影响到最终构建生成产物 */
    NODE_ENV: 'development' | 'production' | 'test';
    /** 当前构建的平台 */
    TARO_ENV: 'weapp' | 'swan' | 'alipay' | 'h5' | 'rn' | 'tt' | 'quickapp' | 'qq' | 'jd';
    /**
     * 当前构建的小程序 appid
     * @description 若不同环境有不同的小程序，可通过在 env 文件中配置环境变量`TARO_APP_ID`来方便快速切换 appid， 而不必手动去修改 dist/project.config.json 文件
     * @see https://taro-docs.jd.com/docs/next/env-mode-config#特殊环境变量-taro_app_id
     */
    TARO_APP_ID: string;
  }
}

// 常用工具类型
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;

// 页面路由参数类型
export interface PageParams {
  [key: string]: string | undefined;
}

// API 响应基础类型
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  success: boolean;
}

// 分页数据类型
export interface PaginationData<T = any> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// 用户信息类型
export interface UserInfo {
  id: string;
  nickname: string;
  avatar: string;
  phone?: string;
  email?: string;
}
