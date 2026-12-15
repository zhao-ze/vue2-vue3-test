<template>
  <div class="base-search">
    <el-input
      v-model="keyword"
      class="base-search__input"
      clearable
      :placeholder="placeholder"
      :disabled="disabled"
      :size="size"
      @keyup.enter.native="handleSearch"
      @clear="handleClear"
    >
      <i slot="prefix" class="el-input__icon el-icon-search"></i>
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
      icon="el-icon-search"
      :size="size"
      :disabled="disabled"
      :loading="loading"
      @click="handleSearch"
    >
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
const DEFAULT_STATUS_OPTIONS = [
  { label: '全部', value: '' },
  { label: '启用', value: '1' },
  { label: '禁用', value: '0' }
];

export default {
  name: 'BaseSearch',
  props: {
    value: {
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
  data() {
    return {
      keyword: this.value,
      status: this.statusValue
    };
  },
  watch: {
    value(val) {
      this.keyword = val;
    },
    keyword(val) {
      this.$emit('input', val);
    },
    statusValue(val) {
      this.status = val;
    },
    status(val) {
      this.$emit('update:statusValue', val);
    }
  },
  methods: {
    getParams() {
      return {
        keyword: this.keyword,
        status: this.status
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
