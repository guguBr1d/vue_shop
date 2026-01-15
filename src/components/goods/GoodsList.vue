<template>
  <div class="app-container">
    <!-- 面包屑导航 -->
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>商品管理</el-breadcrumb-item>
      <el-breadcrumb-item>商品列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 搜索和添加按钮 -->
    <div class="filter-container" style="margin: 20px 0;">
      <el-input
        v-model="listQuery.search"
        placeholder="请输入商品名称"
        style="width: 300px;"
        class="filter-item"
        clearable
        @clear="handleSearch"
      />
      <el-button 
        class="filter-item" 
        type="primary" 
        icon="el-icon-search"
        @click="handleSearch"
        style="margin-left: 10px;"
      >
        搜索
      </el-button>
      <el-button 
        class="filter-item" 
        type="primary" 
        icon="el-icon-plus"
        @click="handleAdd"
        style="margin-left: 10px;"
      >
        添加商品
      </el-button>
    </div>

    <!-- 商品列表表格 -->
    <el-table
      :data="goodsList"
      border
      fit
      highlight-current-row
      style="width: 100%; margin-top: 20px;"
      v-loading="loading"
    >
      <el-table-column label="序号" align="center" width="80" type="index" />

      <el-table-column label="商品名称" min-width="300">
        <template slot-scope="scope">
          <span class="goods-name">{{ scope.row.name }}</span>
        </template>
      </el-table-column>

      <el-table-column label="商品价格（元）" width="120" align="center">
        <template slot-scope="scope">
          <span style="color: #409EFF;">¥{{ scope.row.price }}</span>
        </template>
      </el-table-column>

      <el-table-column label="商品重量" width="100" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.weight }}g</span>
        </template>
      </el-table-column>

      <el-table-column label="创建时间" width="160" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.createTime }}</span>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="160" align="center" fixed="right">
        <template slot-scope="scope">
          <div class="action-buttons">
            <el-button 
              type="primary" 
              size="mini" 
              icon="el-icon-edit"
              @click="handleEdit(scope.row)">
            </el-button>
            <el-button 
              type="danger" 
              size="mini" 
              icon="el-icon-delete"
              @click="handleDelete(scope.row)">
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      background
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      :page-size="listQuery.pageSize"
      :current-page="listQuery.page"
      :page-sizes="[10, 20, 50, 100]"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      style="margin-top: 20px; text-align: right;"
    />
  </div>
</template>

<script>
export default {
  name: 'GoodsList',
  data() {
    return {
      goodsList: [
        {
          id: 1,
          name: '才子TRIES休闲男士尖头皮鞋新款鳄鱼纹头层牛皮男士商务休闲鞋正装皮鞋男鞋 H03C7713',
          price: 268,
          weight: 100,
          createTime: '2024-01-20 16:02'
        },
        {
          id: 2,
          name: 'Nike Air Force 1 空军一号运动鞋 男子低帮复古休闲鞋白色',
          price: 899,
          weight: 350,
          createTime: '2024-01-19 09:30'
        },
        {
          id: 3,
          name: 'Apple iPhone 14 Pro Max 256GB 深空黑色 5G全网通',
          price: 8999,
          weight: 240,
          createTime: '2024-01-18 14:20'
        },
        {
          id: 4,
          name: '小米13 12GB+256GB 黑色 5G手机 徕卡专业光学镜头',
          price: 4299,
          weight: 189,
          createTime: '2024-01-17 11:15'
        },
        {
          id: 5,
          name: '华为Mate60 Pro 12GB+512GB 雅丹黑 卫星通话',
          price: 6999,
          weight: 225,
          createTime: '2024-01-16 08:45'
        },
        {
          id: 6,
          name: '联想ThinkPad X1 Carbon 14英寸轻薄商务本 i7处理器',
          price: 9999,
          weight: 1090,
          createTime: '2024-01-15 10:20'
        },
        {
          id: 7,
          name: '索尼WH-1000XM5无线降噪耳机 黑色 高音质长续航',
          price: 3499,
          weight: 250,
          createTime: '2024-01-14 15:30'
        },
        {
          id: 8,
          name: '戴森V15 Detect无绳吸尘器 强劲吸力 智能感应',
          price: 4990,
          weight: 2800,
          createTime: '2024-01-13 13:45'
        }
      ],
      total: 856,
      loading: false,
      listQuery: {
        search: '',
        page: 1,
        pageSize: 10
      }
    };
  },
  methods: {
    handleSearch() {
      console.log('搜索关键字:', this.listQuery.search);
      // 这里可以调用API进行搜索
    },
    handleAdd() {
      console.log('添加商品');
      // 跳转到添加商品页面或打开弹窗
    },
    handleEdit(row) {
      console.log('编辑商品:', row);
      // 跳转到编辑页面或打开弹窗
    },
    handleDelete(row) {
      this.$confirm('确定要删除该商品吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log('删除商品:', row);
        // 调用API删除商品
        this.$message.success('删除成功');
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    handleSizeChange(size) {
      this.listQuery.pageSize = size;
      this.listQuery.page = 1;
      this.loadGoodsList();
    },
    handleCurrentChange(page) {
      this.listQuery.page = page;
      this.loadGoodsList();
    },
    loadGoodsList() {
      this.loading = true;
      // 模拟API调用
      setTimeout(() => {
        this.loading = false;
      }, 500);
    }
  },
  mounted() {
    this.loadGoodsList();
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.filter-container {
  display: flex;
  align-items: center;
}

.goods-name {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.5;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
}

.action-buttons .el-button {
  margin: 0;
}
</style>