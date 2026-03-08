<template>
  <div class="page">
    <div class="card">
      <h1>花溪云顶滑雪场</h1>
      <img src="https://pic3.zhimg.com/v2-8d1f529d076685a90d7e39c1f5d90a45_1440w.jpg" alt="滑雪场">
      <p>贵阳周边大型滑雪场，雪地浪漫氛围拉满，非常适合情侣互动、拍照。</p>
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