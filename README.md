# 上传基础组件

基于 Vue 封装，支持单文件、多文件、拖拽、分片、重试等上传方式，并发向后台传送数据备注：向下兼容至 IE10

## 分片上传原理介绍

1. 通过 input 上传控件，获取文件对象
1. 将文件对象用 slice 方法切割成多个小块
1. 按照文件名+最后修改时间+文件大小拼接成字符串，再将字符串换算成 md5 值
1. 组装 FromData 请求数据，包含文件名、切片索引、文件 md5 值、切片总数、切片对象
1. 并发向后端请求接口，期间单个切片请求异常会至多重试 3 次
1. 在并发向后端传送数据之前，向后端验证已经上传的切片数量，然后过滤掉已经上传的切片，重复步骤 5
1. 上传进度通过监听 xml.onProgress，获取上传的切片数据，所有已经上传的切片大小相加，除以文件总大小，可以算出上传文件总进度

## 安装

```
yarn add @gboat/base-upload
```

# 使用

> 当前分支已迁移至 **Vue 3 + Element Plus**，宿主项目需安装 `vue@^3.5.0`、`element-plus` 并引入 Element Plus 样式。

## 全局引入

```js
import { createApp } from 'vue';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import BaseSearch from '@gboat/base-upload';
import 'com-test/lib/com-test.css';

const app = createApp(App);
app.use(ElementPlus);
app.use(BaseSearch);
app.mount('#app');
```

## 页面引入

```js
import { BaseSearch } from '@gboat/base-upload';
import 'com-test/lib/com-test.css';

export default {
    components: {
        BaseSearch
    }
};
```

## 双向绑定（Vue 3）

- 关键词使用 `v-model="keyword"`（对应 `modelValue` / `update:modelValue`）。
- 状态筛选使用 `v-model:status-value="status"`（替代 Vue 2 的 `:status-value.sync`）。

注意：如果想独立引入 css 需要在 vue.config.js 中 css.extract 字段配置

### Example

```html
<template>
    <div>
        <base-upload
            action="http://localhost:7000/upload"
            @error="error"
            @success="success"
            @progress="progress"
        ></base-upload>
    </div>
</template>

<script>
    export default {
        data() {
            return {};
        },
        methods: {
            success(res) {
                console.log(res);
            },
            progress(e, percent, file, fileList) {
                console.log(e, percent, file, fileList);
            },
            error(err) {
                console.log(err);
            }
        }
    };
</script>
```

### 手动上传

```html
<template>
    <div>
        <base-upload ref="upload" action="http://localhost:7000/upload" :autoUpload="false">
            <span slot="trigger">选取文件</span>
            <span @click="submitUpload">开始上传</span>
        </base-upload>
    </div>
</template>

<script>
    export default {
        data() {
            return {};
        },
        methods: {
            submitUpload() {
                this.$refs.upload.submit();
            }
        }
    };
</script>
```

### Attributes

| 参数 | 说明 | 类型 | 可选值 | 默认值 |
| --- | --- | --- | --- | --- |
| action | 上传文件接口地址 | string | — | — |
| queryAction | 可选参数(后端查询切片接口地址)，开启分片后有效。功能：切片断点续传，查询已上传的切片 | string | — | — |
| retry | 上传失败，重试次数,0 代表不重试 | Number | — | 0 |
| interval | 上传失败，重试次数间隔时间，单位毫秒 | Number | — | 3000 |
| concurrency | 分片上传文件并发数 | Number | — | 3 |
| chunkSize | 文件切片的大小 ，文件大于设定值，会自动分片。单位：b,kb,mb,gb,tb | String | — | - |
| name | 上传的文件字段名 | string | — | upload |
| headers | 设置上传的请求头部 | object | — | — |
| withCredentials | 支持发送 cookie 凭证信息 | boolean | — | false |
| data | 上传时附带的额外参数 (兼容老接口，如果 data 中包含 newResumableUpload=true，不分片情况下，上传参数会默认带上 chunk=0，chunks=1) | object | — | - |
| dataFun | 上传额外参数回调，每个文件会执行一次该函数，用来实现批量文件上传，自定义参数或覆盖已有的参数，需返回一个 Object， | function(file, fileID) |  | - |
| drag | 是否启用拖拽上传(支持拖拽文件夹) | boolean | — | false |
| multiple | 是否支持多选文件 | boolean | — | false |
| webkitdirectory | 是否支持上传文件夹 | boolean | — | false |
| disabled | 是否禁用组件 | boolean | — | false |
| accept | 接受上传的文件类型,如：accept="image/gif,image/jpeg" | string | — | — |
| unique | 上传的文件名称是否唯一 | boolean | — | false |
| autoUpload | 是否在选取文件后立即进行上传 | boolean | — | true |
| before | 文件弹窗显示之前回调；返回 true 或 undefined 则打开上传文件对话框 | function |  | true |
| before-upload | 上传文件之前的钩子。若返回 false 停止所有文件上传；返回数组(例如：[文件对象]或者[{file:文件对象,action:'上传地址(非必填)',queryAction:'查询分片接口地址(非必填)',queryParams:"查询分片接口其他参数(非必填)"}])，则上传数组中所有文件对象；返回 true 或 undefined，则上传选择的所有文件 | function(files) | — | true |
| change | 原生 change 事件 | function(e) | — | - |
| file-list | 上传的文件列表, 例如: [{id: '文件 id,必须唯一',name:"文件名称",file:"文件对象",size:"文件大小",percent:"文件进度",data:"上传成功，接口返回的结果",response:"数组结构，包含每次上传成功，接口返回的结果(所有分片)",status:"success/fail/uploading"}] | array |  | [] |
| unshift | unshift 形式添加到 file-list | boolean |  | false |
| fullRes | 是否返回完整的 xml 对象 | boolean |  | false |

```
注意:
action、queryAction：如果该参数存在，则优先使用该属性值，否则使用before-upload钩子返回的action、queryAction值（用于处理每个文件，不同的上传接口地址场景）

```

## Events

| 事件名称 | 说明                 | 回调参数                             |
| -------- | -------------------- | ------------------------------------ |
| success  | 文件上传成功时的钩子 | function(response,info,file)         |
| progress | 文件上传时的进度钩子 | function(e, percent, file, fileList) |
| error    | 文件上传失败时的钩子 | function(object)                     |

### Slot

| 名称 | 描述 |
| --- | --- |
| trigger | 触发文件选择框的内容 ,备注：需要 autoUpload=false |
| abort | 取消上传；调用此方法：this.$refs.upload.abort()；无参数取消所有；第一个参数是文件 ID 或文件对象(null 代表取消所有)，会取消对应文件上传;第二个参数是成功回调函数，且参数为([原始文件对象]),只有请求中才能触发此回调； |
| — | 自定义内容 |

## 开发

```
yarn install
yarn serve
yarn lib
```
