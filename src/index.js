import Component from './index.vue';
// 定义 install 方法
const install = function (Vue) {
  if (install.installed) {
    return;
  }
  install.installed = true;
  // 注册组件
  Vue.component(Component.name, Component);
};
if (typeof window !== 'undefined' && window.Vue) {
  install(window.Vue);
}
export default {
  // 导出的对象必须具备一个 install 方法
  install,
  BaseSearch: Component
};

export { Component as BaseSearch };

