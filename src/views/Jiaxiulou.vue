<template>
  <div class="page">
    <div class="card">
      <h1>甲秀楼</h1>
      <img src="https://img1.baidu.com/it/u=826652304,2179313460&fm=8&app=20&size=f1200,800&n=0&g=4n&q=100&sec=1739002352&di=7ae1ed9c2d3f4f3290abc1c419d9350e&imgtype=jpg&er=6&src=http%3A%2F%2Fimg0%2Dimg%2Ezzfile%2Ecn%2Fpic%2F2020%2F05%2F15%2F10%2F25%2F58%2F580%2Ejpg" alt="甲秀楼">
      <p>贵阳地标古建筑，始建于明朝，河畔楼阁，夜景极美，充满文艺气息。</p>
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