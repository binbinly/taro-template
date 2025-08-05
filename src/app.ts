import type { PropsWithChildren } from 'react';
import { Component } from 'react';

import './app.scss';

class App extends Component<PropsWithChildren> {
  override componentDidMount() {}

  componentDidShow() {}

  componentDidHide() {}

  // this.props.children 是将要会渲染的页面
  override render() {
    return this.props.children;
  }
}

export default App;
