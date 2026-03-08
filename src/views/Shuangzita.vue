<template>
  <div class="page">
    <div class="card">
      <h1>贵阳双子塔</h1>
      <img src="https://img0.baidu.com/it/u=2546024887,2764300220&fm=8&app=20&size=f1200,800&n=0&g=4n&q=100&sec=1739002410&di=8ee7853c8d3f4f3290abc1c419d9350e&imgtype=jpg&er=6&src=http%3A%2F%2Fpic1%2Ezhimg%2Ecom%2Fv2%2D7d1f529d076685a90d7e39c1f5d90a45%5F1440w%2Ejpg" alt="双子塔">
      <p>贵阳花果园地标，超高摩天大楼，夜景灯光震撼，是城市打卡必拍地。</p>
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