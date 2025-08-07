<script setup lang="ts">
import { ref } from 'vue';
import CounterControls from './components/CounterControls.vue';
import CounterDisplay from './components/CounterDisplay.vue';

const counterValue = ref(0);

function increase() {
  counterValue.value++;
}

function decrease() {
  counterValue.value--;
}

function reset()
{
  counterValue.value = 0;
}

</script>

<template>
  <div class="flex items-center justify-center h-screen flex-col main ">
    <div class="flex items-center justify-center flex-col border-white-200 border p-10 rounded-xl">
      <h1 class="text text-bold text-white text-3xl py-3 ">Counter-app</h1>
      <CounterControls v-on:increase="increase" v-on:decrease="decrease" v-on:reset="reset" class="max-w-80" />
      <br />
      <CounterDisplay :count="counterValue" />
    </div>
  </div>
</template>

<style scoped>
.text {
  font-weight: 900;
}


.main {
  background-color: darkslategray;
}
</style>
