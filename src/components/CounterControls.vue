<script lang="ts" setup>

const emit = defineEmits(['increase', 'decrease'])

function increaseFunc() {
emit('increase');
}

function decreaseFunc() {
emit('decrease');
}

</script>

<template>
    <div class="flex gap-1">
        <button class="bg-red-400 p-1 w-8 border-2 border-solid rounded-md" @click="decreaseFunc()">-1</button>
        <button class="bg-blue-400 p-1 w-8 border-2 border-solid rounded-md" @click="increaseFunc()">+1</button>
    </div>
</template>