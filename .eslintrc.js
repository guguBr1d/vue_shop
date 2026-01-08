module.exports = {
  root: true,

  env: {
    node: true
  },

  extends: [
    'plugin:vue/essential',
    '@vue/standard'
  ],

  parserOptions: {
    parser: '@babel/eslint-parser'
  },

  rules: {
    'no-console': 'off',
    'no-debugger': 'off',
    'vue/multi-word-component-names': 'off',  // 关闭组件名检查
    'no-unused-vars': 'off',  // 关闭未使用变量检查
    'import/no-duplicates': 'off',  // 关闭重复导入检查
  }

}
