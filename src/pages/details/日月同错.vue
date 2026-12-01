<script lang="ts" setup>
const timelineConfig = [
  {
    date: '公元 525 年',
    title: '三真法门 创立',
    content: '姜明子 创立三真法门',
  },
  {
    date: '公元 1854 年',
    title: '三真法门 遇难',
    content: '',
  },
  {
    date: '公元 1906 年',
    title: '高皓光',
    content: '三真法门 217 代门主 马朝 收徒 高皓光',
  },
  {
    date: '公元 2020 年',
    title: '段星炼',
    content: '三真法门 221 代门主 周六晴 的师弟 段星炼',
  },
]
</script>

<template>
  <div class="text-4xl mt-4 ml-50px mb-3 flex items-center gap-1">
    <button
      class="cursor-pointer bg-transparent border-0 p-0 text-4xl"
      @click="$router.push('/')"
    >
      <span class="i-mdi:arrow-u-left-top"></span>
    </button>
    <span> 日月同错 </span>
  </div>
  <hr class="border-0 border-(0 t solid gray-3) mb-4" />
  <div class="px-50px relative">
    <div class="absolute left-0 top-0 bottom-0 w-1px bg-gray-3"></div>
    <ul class="[list-style:none] m-0 p-0">
      <li v-for="item in timelineConfig" class="relative pl-8 pb-10">
        <span
          class="i-mdi:circle absolute left-0 top-1 -translate-x-1/2 text-blue-6"
        ></span>
        <time class="font-mono italic">{{ item.date }}</time>
        <div class="text-lg font-black">{{ item.title }}</div>
        <div>{{ item.content }}</div>
      </li>
    </ul>
  </div>
</template>
