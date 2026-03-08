<template>
  <div class="app-container">
    <div class="decor-top"></div>

    <header class="header-banner">
      <div class="banner-bg"></div>
      <div class="banner-content">
        <div class="heart-icon">❤️</div>
        <h1>贵阳恋爱清单 2026</h1>
        <p class="location">📍 中国贵州省贵阳市</p>
        <p class="date-range">2026年2月24日 - 3月1日</p>
        <div class="divider"></div>
      </div>
    </header>

    <div class="core-info">
      <div class="info-row">
        <div class="info-card">
          <div class="card-header">
            <span class="icon">📅</span>
            <span>行程阶段</span>
          </div>
          <ul class="phase-list">
            <li class="phase-item">
              <strong>花果园都市浪漫阶段</strong>
              <p class="date-tag">2月24日 - 2月26日上午</p>
            </li>
            <li class="phase-item">
              <strong>大学城深度体验阶段</strong>
              <p class="date-tag">2月26日下午 - 3月1日</p>
            </li>
          </ul>
        </div>

        <div class="info-card">
          <div class="card-header">
            <span class="icon">⭐</span>
            <span>三大锚点</span>
          </div>
          <ul class="anchor-list">
            <li class="anchor-item">
              <span class="anchor-name">做美甲</span>
              <span class="anchor-date">(2月25日)</span>
            </li>
            <li class="anchor-item">
              <span class="anchor-name">打戒指</span>
              <span class="anchor-date">(2月27日)</span>
            </li>
            <li class="anchor-item">
              <span class="anchor-name">滑雪</span>
              <span class="anchor-date">(2月27日)</span>
            </li>
          </ul>
        </div>

        <div class="info-card">
          <div class="card-header">
            <span class="icon">💖</span>
            <span>行程基调</span>
          </div>
          <p class="tone-text">
            以清单为蓝图，结合休憩、互动与探索，预留弹性空间
          </p>
        </div>
      </div>
    </div>

    <div class="schedule-section">
      <h2 class="section-title">
        <span class="title-icon">🗓️</span>
        详细行程安排
      </h2>

      <div class="phase-section">
        <div class="phase-title" @click="togglePhase('phase1')" :class="{ active: phase1Open }">
          <span class="toggle-icon">{{ phase1Open ? '▼' : '▶' }}</span>
          第一阶段：花果园都市浪漫
        </div>
        <transition name="fade-slide">
          <div v-show="phase1Open" class="phase-content">
            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月24日</span> 启程与安顿日
              </div>
              <div class="schedule-content">
                <div class="time-block">
                  <h4 class="time-label">上午</h4>
                  <p class="time-desc">接到宝宝，前往花果园住宿处安顿。</p>
                </div>
                <div class="time-block">
                  <h4 class="time-label">晚上</h4>
                  <p class="time-desc">晚餐 + 赌约 / 抖音评论小游戏</p>
                </div>
              </div>
            </div>

            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月25日</span> 都市漫步与美甲日
              </div>
              <div class="schedule-content">
                <div class="time-block">
                  <h4 class="time-label">10:00-12:30</h4>
                  <p class="time-desc">
                    <span class="spot" @click="show('shazhichuan')">砂之船奥莱</span>
                    <span class="must-do">【做美甲】</span>
                  </p>
                </div>
                <div class="time-block">
                  <h4 class="time-label">14:00-17:00</h4>
                  <p class="time-desc">
                    <span class="spot" @click="show('jiaxiulou')">甲秀楼</span>
                    →
                    <span class="spot" @click="show('shuangzita')">双子塔</span>
                  </p>
                </div>
                <div class="time-block">
                  <h4 class="time-label">傍晚/晚上</h4>
                  <p class="time-desc">
                    <span class="spot" @click="show('dongshansi')">东山寺</span>（备选）
                    拍摄夜景【合照】
                  </p>
                </div>
              </div>
            </div>

            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月26日</span> 前往大学城
              </div>
            </div>
          </div>
        </transition>
      </div>

      <div class="phase-section">
        <div class="phase-title" @click="togglePhase('phase2')" :class="{ active: phase2Open }">
          <span class="toggle-icon">{{ phase2Open ? '▼' : '▶' }}</span>
          第二阶段：大学城深度体验
        </div>
        <transition name="fade-slide">
          <div v-show="phase2Open" class="phase-content">
            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月26日</span> 民宿温馨夜
              </div>
            </div>

            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月27日</span> 打戒指 + 滑雪
              </div>
              <div class="time-block">
                <h4 class="time-label">下午</h4>
                <p class="time-desc">
                  <span class="spot" @click="show('huaxixuedi')">花溪云顶滑雪场</span>
                  <span class="must-do">【滑雪】</span>
                </p>
              </div>
            </div>

            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">2月28日</span> 文化休闲日
              </div>
              <div class="time-block">
                <h4 class="time-label">上午</h4>
                <p class="time-desc">
                  <span class="spot" @click="show('yelanggu')">夜郎谷</span>
                </p>
              </div>
              <div class="time-block">
                <h4 class="time-label">下午</h4>
                <p class="time-desc">
                  <span class="spot" @click="show('qingyanguzhen')">青岩古镇</span>
                  <span class="must-do">【古镇吃蹄花】</span>
                </p>
              </div>
            </div>

            <div class="day-card">
              <div class="day-header">
                <span class="day-badge">3月1日</span> 返程日
              </div>
            </div>
          </div>
        </transition>
      </div>
    </div>

    <footer class="app-footer">
      <div class="footer-heart">❤️</div>
      <p>贵阳恋爱清单 · 2026</p>
      <p class="footer-sub">愿我们的每一段旅程都温柔且浪漫</p>
    </footer>

    <div class="decor-bottom"></div>

    <!-- 弹窗 -->
    <div class="popup" v-show="showPopup" @click="hide">
      <div class="popup-inner" @click.stop>
        <img :src="info.img" alt="">
        <h3>{{ info.title }}</h3>
        <p>{{ info.desc }}</p>
        <button @click="hide">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const phase1Open = ref(true)
const phase2Open = ref(true)

function togglePhase(p) {
  if (p === 'phase1') phase1Open.value = !phase1Open.value
  else phase2Open.value = !phase2Open.value
}

const showPopup = ref(false)
const info = reactive({ title: '', img: '', desc: '' })

const data = {
  shazhichuan: {
    title: '砂之船奥莱',
    img: 'https://picsum.photos/id/1031/800/450',
    desc: '贵阳大型购物商圈，集购物、餐饮、休闲一体，适合情侣逛街、做美甲。'
  },
  jiaxiulou: {
    title: '甲秀楼',
    img: 'https://picsum.photos/id/1058/800/450',
    desc: '贵阳地标古建筑，明代始建，河畔楼阁，夜景极美。'
  },
  shuangzita: {
    title: '双子塔',
    img: 'https://picsum.photos/id/1033/800/450',
    desc: '贵阳花果园地标，超高摩天大楼，夜景灯光震撼。'
  },
  dongshansi: {
    title: '东山寺',
    img: 'https://picsum.photos/id/1018/800/450',
    desc: '可俯瞰贵阳全城，日落与夜景绝美，适合情侣散步。'
  },
  yelanggu: {
    title: '夜郎谷',
    img: 'https://picsum.photos/id/1015/800/450',
    desc: '神秘石头城堡，艺术气息浓厚，拍照超出片。'
  },
  qingyanguzhen: {
    title: '青岩古镇',
    img: 'https://picsum.photos/id/1036/800/450',
    desc: '贵州四大古镇之一，明清古建筑，特色小吃超多。'
  },
  huaxixuedi: {
    title: '花溪云顶滑雪场',
    img: 'https://picsum.photos/id/1043/800/450',
    desc: '贵阳周边大型滑雪场，雪地浪漫，适合情侣互动。'
  }
}

function show(key) {
  info.title = data[key].title
  info.img = data[key].img
  info.desc = data[key].desc
  showPopup.value = true
}

function hide() {
  showPopup.value = false
}
</script>

<style scoped>
.app-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
  background: #fff8fa;
  min-height: 100vh;
  font-family: sans-serif;
  position: relative;
}
.decor-top,.decor-bottom {
  height: 12px;
  background: linear-gradient(90deg,#ff9a9e,#fad0c4,#ff9a9e);
}
.header-banner {
  background: linear-gradient(135deg,#ff9a9e,#fad0c4);
  color: white;
  text-align: center;
  padding: 30px 20px;
  border-radius: 20px;
  margin: 20px 0;
}
.heart-icon {
  font-size: 30px;
}
.divider {
  width: 100px;
  height: 2px;
  background: white;
  margin: 10px auto;
}
.core-info {
  margin: 30px 0;
}
.info-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.info-card {
  flex: 1;
  min-width: 250px;
  background: white;
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 2px 10px #0001;
}
.card-header {
  font-size: 18px;
  font-weight: bold;
  color: #ff6b9e;
  margin-bottom: 12px;
}
.phase-list,.anchor-list {
  list-style: none;
  padding: 0;
}
.phase-item {
  padding: 8px 0;
}
.date-tag {
  color: #888;
  font-size: 14px;
}
.anchor-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
}
.tone-text {
  line-height: 1.6;
  color: #666;
}
.schedule-section {
  margin: 40px 0;
}
.section-title {
  font-size: 22px;
  color: #ff6b9e;
  margin-bottom: 20px;
}
.phase-title {
  background: #ffe8ee;
  padding: 14px 18px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: bold;
  color: #ff6b9e;
  margin-bottom: 10px;
}
.phase-title.active {
  background: #ff6b9e;
  color: white;
}
.day-card {
  background: white;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px #0001;
}
.day-header {
  font-weight: bold;
  font-size: 17px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.day-badge {
  background: #ff6b9e;
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 14px;
}
.time-block {
  margin: 14px 0;
}
.time-label {
  color: #ff6b9e;
  font-weight: bold;
}
.time-desc {
  line-height: 1.6;
}
.spot {
  color: #ff6b9e;
  font-weight: bold;
  cursor: pointer;
  text-decoration: underline;
}
.must-do {
  color: #e63946;
  font-weight: bold;
}
.app-footer {
  text-align: center;
  padding: 30px 0;
  color: #888;
}
.footer-heart {
  font-size: 20px;
}

/* 弹窗 */
.popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.popup-inner {
  background: white;
  max-width: 500px;
  width: 90%;
  padding: 24px;
  border-radius: 20px;
  text-align: center;
}
.popup-inner img {
  width: 100%;
  border-radius: 12px;
  margin-bottom: 16px;
}
.popup-inner h3 {
  color: #ff6b9e;
  margin: 0 0 10px;
}
.popup-inner p {
  color: #555;
  line-height: 1.6;
}
.popup-inner button {
  margin-top: 16px;
  padding: 10px 20px;
  background: #ff6b9e;
  color: white;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}

.fade-slide-enter-from { opacity: 0; transform: translateY(20px); }
.fade-slide-enter-active { transition: all 0.3s; }
</style>