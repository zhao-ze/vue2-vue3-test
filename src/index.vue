<template>
  <div class="base-search">
    <el-input
      v-model="keyword"
      class="base-search__input"
      clearable
      :placeholder="placeholder"
      :disabled="disabled"
      :size="size"
      @keyup.enter="handleSearch"
      @clear="handleClear"
    >
      <template #prefix>
        <el-icon class="base-search__prefix-icon"><Search /></el-icon>
      </template>
    </el-input>

    <el-select
      v-if="showStatus"
      v-model="status"
      class="base-search__select"
      clearable
      :placeholder="statusPlaceholder"
      :disabled="disabled"
      :size="size"
    >
      <el-option
        v-for="item in statusOptions"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>

    <el-button
      type="primary"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      @click="handleSearch"
    >
      <template #icon>
        <Search />
      </template>
      {{ searchText }}
    </el-button>
    <el-button
      :size="size"
      :disabled="disabled"
      @click="handleReset"
    >
      {{ resetText }}
    </el-button>

    <slot :keyword="keyword" :status="status" />
  </div>
</template>

<script>
import { Search } from '@element-plus/icons-vue';

const DEFAULT_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '启用', value: '1' },
  { label: '禁用', value: '0' }
];

export default {
  name: 'BaseSearch',
  components: {
    Search
  },
  props: {
    modelValue: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '请输入关键词'
    },
    showStatus: {
      type: Boolean,
      default: true
    },
    statusValue: {
      type: [String, Number],
      default: ''
    },
    statusOptions: {
      type: Array,
      default: () => DEFAULT_STATUS_OPTIONS
    },
    statusPlaceholder: {
      type: String,
      default: '请选择状态'
    },
    searchText: {
      type: String,
      default: '搜索'
    },
    resetText: {
      type: String,
      default: '重置'
    },
    size: {
      type: String,
      default: 'small'
    },
    disabled: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue', 'update:statusValue', 'search', 'reset', 'clear'],
  data() {
    return {
      keyword: this.modelValue,
      status: this.statusValue
    };
  },
  watch: {
    modelValue(val) {
      this.keyword = val;
    },
    keyword(val) {
      this.$emit('update:modelValue', val);
    },
    statusValue(val) {
      this.status = val;
    },
    status(val) {
      this.$emit('update:statusValue', val == null ? '' : val);
    }
  },
  methods: {
    getParams() {
      return {
        keyword: this.keyword,
        status: this.status == null ? '' : this.status
      };
    },
    handleSearch() {
      const params = this.getParams();
      this.$emit('search', params);
    },
    handleReset() {
      this.keyword = '';
      this.status = '';
      const params = this.getParams();
      this.$emit('reset', params);
      this.$emit('search', params);
    },
    handleClear() {
      this.$emit('clear');
    }
  }
};
</script>

<style lang="scss" scoped>
.base-search {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;

  &__input {
    width: 220px;
  }

  &__select {
    width: 140px;
  }
}
</style>
