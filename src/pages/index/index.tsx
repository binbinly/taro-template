import { View, Text } from '@tarojs/components';
import type { PropsWithChildren } from 'react';
import { Component } from 'react';
import { AtButton } from 'taro-ui';

import './index.scss';

export default class Index extends Component<PropsWithChildren> {
  override componentDidMount() {}

  override componentWillUnmount() {}

  componentDidShow() {}

  componentDidHide() {}

  override render() {
    return (
      <View className='index'>
        <Text className='title'>Hello world!</Text>
        <AtButton type='primary'>I need Taro UI</AtButton>
        <Text className='question'>Taro UI 支持 Vue 了吗？</Text>
        <AtButton type='primary' circle={true}>
          支持
        </AtButton>
        <Text className='question'>共建？</Text>
        <AtButton type='secondary' circle={true}>
          来
        </AtButton>
      </View>
    );
  }
}
