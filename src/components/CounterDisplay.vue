<script lang="ts" setup>
import { computed } from 'vue';

const props = defineProps<{
  count: number
}>();

const isBig = computed(() => {
    return props.count > 5;
})

</script>


<template>
    <div data-testid="counter-display" :class="{'big text-2xl border-8': isBig}" class="display bg-pink-500 transition-all delay-50 duration-300 rounded-md border-solid border w-14 text-center text-white p-1">
        {{ count }}
    </div>
</template>

<style scoped>
    .big {
        color: blueviolet;
    }
</style>