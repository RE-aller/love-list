<template>
  <div class="page">
    <div class="card">
      <h1>夜郎谷</h1>
      <img src="https://img1.baidu.com/it/u=326652304,2179313460&fm=8&app=20&size=f1200,800&n=0&g=4n&q=100&sec=1739002352&di=7ae1ed9c2d3f4f3290abc1c419d9350e&imgtype=jpg&er=6&src=http%3A%2F%2Fpic0%2Ezzfile%2Ecn%2Fpic%2F2020%2F05%2F15%2F10%2F25%2F58%2F580%2Ejpg" alt="夜郎谷">
      <p>神秘石头城堡，艺术气息浓厚，充满童话与异域风情，拍照超出片。</p>
      <button @click="$router.back()">← 返回清单</button>
    </div>
  </div>
</template>
<style scoped>
.page{padding:40px 20px;background:#fff8fa;min-height:100vh;display:flex;justify-content:center}
.card{max-width:600px;background:white;border-radius:20px;padding:30px;box-shadow:0 4px 20px rgba(255,154,158,.1)}
img{width:100%;border-radius:16px;margin:20px 0}
button{background:#ff6b9e;color:white;border:none;padding:10px 20px;border-radius:10px;margin-top:20px;cursor:pointer}
</style>