<template>
  <div id="app" class="demo">
    <h2>BaseSearch 组件测试（Vue 3 + Element Plus）</h2>

    <base-search
      v-model="keyword"
      v-model:status-value="status"
      :loading="loading"
      @search="onSearch"
      @reset="onReset"
      @clear="onClear"
    />

    <div class="demo__result">
      <p>关键词：{{ keyword || '-' }}</p>
      <p>状态：{{ status === '' ? '全部' : status }}</p>
      <p>最近事件：{{ lastEvent }}</p>
      <pre>{{ lastParams }}</pre>
    </div>
  </div>
</template>

<script>
import { ElMessage } from 'element-plus';
import BaseSearch from '../src/index.vue';

export default {
  name: 'App',
  components: {
    BaseSearch
  },
  data() {
    return {
      keyword: '',
      status: '',
      loading: false,
      lastEvent: '-',
      lastParams: {}
    };
  },
  methods: {
    onSearch(params) {
      this.loading = true;
      this.lastEvent = 'search';
      this.lastParams = params;
      setTimeout(() => {
        this.loading = false;
        ElMessage.success(`搜索：${params.keyword || '(空)'} / 状态：${params.status || '全部'}`);
      }, 500);
    },
    onReset(params) {
      this.lastEvent = 'reset';
      this.lastParams = params;
      ElMessage.info('已重置');
    },
    onClear() {
      this.lastEvent = 'clear';
    }
  }
};
</script>

<style lang="scss">
.demo {
  max-width: 720px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  color: #303133;

  h2 {
    margin-bottom: 20px;
    font-size: 20px;
  }

  &__result {
    margin-top: 24px;
    padding: 16px;
    background: #f5f7fa;
    border-radius: 6px;
    font-size: 14px;
    line-height: 1.8;

    pre {
      margin: 8px 0 0;
      padding: 12px;
      background: #fff;
      border-radius: 4px;
      color: #606266;
    }
  }
}
</style>
