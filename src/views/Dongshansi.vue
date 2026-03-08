<template>
  <div class="page">
    <div class="card">
      <h1>东山寺</h1>
      <img src="https://pic1.zhimg.com/v2-5f5c5d9c076685a90d7e39c1f5d90a45_1440w.jpg" alt="东山寺">
      <p>位于贵阳东山，可俯瞰全城，日落与夜景绝美，适合情侣安静散步。</p>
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