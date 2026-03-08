<template>
  <div class="page">
    <div class="card">
      <h1>砂之船奥莱</h1>
      <img src="https://pic2.zhimg.com/v2-7d1f529d076685a90d7e39c1f5d90a45_1440w.jpg" alt="砂之船奥莱">
      <p>贵阳大型购物商圈，集购物、餐饮、休闲一体，适合情侣逛街、做美甲、轻松约会。</p>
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