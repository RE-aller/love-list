<template>
  <div class="page">
    <div class="card">
      <h1>青岩古镇</h1>
      <img src="https://img2.baidu.com/it/u=1234567890,9876543210&fm=8&app=20&size=f1200,800&n=0&g=4n&q=100&sec=1739002352&di=7ae1ed9c2d3f4f3290abc1c419d9350e&imgtype=jpg&er=6&src=http%3A%2F%2Fpic2%2Ezzfile%2Ecn%2Fpic%2F2020%2F05%2F15%2F10%2F25%2F58%2F580%2Ejpg" alt="青岩古镇">
      <p>贵州四大古镇之一，明清古建筑，特色小吃超多，必吃蹄花，氛围超适合情侣。</p>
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