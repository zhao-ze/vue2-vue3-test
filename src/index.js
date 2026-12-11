import Component from './index.vue';

// 定义 install 方法（Vue 3 接收应用实例 app）
const install = function (app) {
  if (install.installed) {
    return;
  }
  install.installed = true;
  // 注册组件
  app.component(Component.name, Component);
};

export default {
  // 导出的对象必须具备一个 install 方法
  install,
  BaseSearch: Component
};

export { Component as BaseSearch };
