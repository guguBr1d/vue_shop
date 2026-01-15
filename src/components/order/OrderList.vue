<template>
  <div class="app-container">
    <!-- 面包屑导航 -->
    <el-breadcrumb separator="/">
      <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      <el-breadcrumb-item>订单管理</el-breadcrumb-item>
      <el-breadcrumb-item>订单列表</el-breadcrumb-item>
    </el-breadcrumb>

    <!-- 搜索框 - 使用栅格系统 -->
    <el-row :gutter="20" class="filter-container" style="margin: 20px 0;">
      <el-col :span="8" :xs="24" :sm="12" :md="8" :lg="6">
        <el-input
          v-model="listQuery.search"
          placeholder="请输入订单编号或商品名称"
          class="filter-item"
          clearable
          @clear="handleSearch"
        >
          <el-button
            slot="append"
            icon="el-icon-search"
            @click="handleSearch"
          />
        </el-input>
      </el-col>
    </el-row>

    <!-- 订单列表表格 -->
    <el-table
      :data="orderList"
      border
      fit
      highlight-current-row
      style="width: 100%; margin-top: 20px;"
      v-loading="loading"
    >
      <el-table-column label="#" width="50px">
        <template slot-scope="scope">
          <span>{{ scope.$index + 1 }}</span>
        </template>
      </el-table-column>

      <el-table-column label="订单编号" >
        <template slot-scope="scope">
          <span class="order-number">{{ scope.row.orderNumber }}</span>
        </template>
      </el-table-column>

      <el-table-column label="订单价格" >
        <template slot-scope="scope">
          <span style="color: #E6A23C;">¥{{ scope.row.orderPrice }}</span>
        </template>
      </el-table-column>

      <el-table-column label="是否付款" >
        <template slot-scope="scope">
          <el-tag 
            :type="scope.row.paymentStatus === '已付款' ? 'success' : 'danger'"
            size="small"
          >
            {{ scope.row.paymentStatus }}
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="是否发货" >
        <template slot-scope="scope">
          <el-tag 
            :type="scope.row.deliveryStatus === '是' ? 'success' : 'info'"
            size="small"
          >
            {{ scope.row.deliveryStatus }}
          </el-tag>
        </template>
      </el-table-column>

      <el-table-column label="下单时间" >
        <template slot-scope="scope">
          <span>{{ scope.row.orderTime }}</span>
        </template>
      </el-table-column>

      <el-table-column label="操作"   fixed="right">
        <template slot-scope="scope">
          <div class="action-buttons">
            <el-button 
              type="primary" 
              size="mini" 
              icon="el-icon-edit"
              circle
              @click="handleEdit(scope.row)"
              title="编辑"
            />
            <el-button 
              type="success" 
              size="mini" 
              icon="el-icon-view"
              circle
              @click="handleView(scope.row)"
              title="查看详情"
            />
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
  name: 'OrderList',
  data() {
    return {
      orderList: [
        {
          id: 1,
          orderNumber: 'g7kmck6qhjaui5g2',
          orderPrice: 100,
          paymentStatus: '未付款',
          deliveryStatus: '否',
          orderTime: '1970-01-19 22:11:42'
        },
        {
          id: 2,
          orderNumber: 'g7kmck6qujauim7bv',
          orderPrice: 120,
          paymentStatus: '已付款',
          deliveryStatus: '是',
          orderTime: '1970-01-19 22:11:42'
        },
        {
          id: 3,
          orderNumber: 'h8lnck7rjaui8g3c',
          orderPrice: 250,
          paymentStatus: '已付款',
          deliveryStatus: '是',
          orderTime: '1970-01-19 22:11:43'
        },
        {
          id: 4,
          orderNumber: 'i9modk8sjaui9h4d',
          orderPrice: 180,
          paymentStatus: '未付款',
          deliveryStatus: '否',
          orderTime: '1970-01-19 22:11:44'
        },
        {
          id: 5,
          orderNumber: 'j1nek9tjaui0i5e',
          orderPrice: 320,
          paymentStatus: '已付款',
          deliveryStatus: '是',
          orderTime: '1970-01-19 22:11:45'
        },
        {
          id: 6,
          orderNumber: 'k2ofl0ujaui1j6f',
          orderPrice: 95,
          paymentStatus: '未付款',
          deliveryStatus: '否',
          orderTime: '1970-01-19 22:11:46'
        },
        {
          id: 7,
          orderNumber: 'l3pgm1vjaui2k7g',
          orderPrice: 420,
          paymentStatus: '已付款',
          deliveryStatus: '是',
          orderTime: '1970-01-19 22:11:47'
        },
        {
          id: 8,
          orderNumber: 'm4qhn2wjaui3l8h',
          orderPrice: 150,
          paymentStatus: '未付款',
          deliveryStatus: '否',
          orderTime: '1970-01-19 22:11:48'
        },
        {
          id: 9,
          orderNumber: 'n5rio3xjaui4m9i',
          orderPrice: 280,
          paymentStatus: '已付款',
          deliveryStatus: '是',
          orderTime: '1970-01-19 22:11:49'
        }
      ],
      total: 85,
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
      // 这里可以调用API进行订单搜索
    },
    handleEdit(row) {
      console.log('编辑订单:', row);
      // 打开订单编辑弹窗或页面
    },
    handleView(row) {
      console.log('查看订单详情:', row);
      // 打开订单详情页面
    },
    handleDelete(row) {
      this.$confirm('确定要删除该订单吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        console.log('删除订单:', row);
        // 调用API删除订单
        this.$message.success('删除成功');
      }).catch(() => {
        this.$message.info('已取消删除');
      });
    },
    handleSizeChange(size) {
      this.listQuery.pageSize = size;
      this.listQuery.page = 1;
      this.loadOrderList();
    },
    handleCurrentChange(page) {
      this.listQuery.page = page;
      this.loadOrderList();
    },
    loadOrderList() {
      this.loading = true;
      // 模拟API调用
      setTimeout(() => {
        this.loading = false;
      }, 500);
    },
    handleRefresh() {
      console.log('刷新订单列表');
      this.loadOrderList();
      this.$message.success('刷新成功');
    },
    handleExport() {
      console.log('导出订单数据');
      this.$message.info('导出功能开发中');
    },
    handlePrint() {
      console.log('打印订单列表');
      this.$message.info('打印功能开发中');
    }
  },
  mounted() {
    this.loadOrderList();
  }
};
</script>

<style scoped>
.app-container {
  padding: 20px;
}

.filter-container {
  margin-bottom: 20px;
}

.button-group {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .button-group {
    justify-content: flex-start;
    margin-top: 10px;
  }
}

.order-number {
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 12px;
  color: #666;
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