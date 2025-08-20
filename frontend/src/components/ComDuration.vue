<script setup>
import { computed } from "vue";
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";

dayjs.extend(duration);

const props = defineProps({
  startTime: { type: String, required: true },
  endTime: { type: String, required: true }
});

const readableDuration = computed(() => {
  const start = dayjs(props.startTime);
  const end = dayjs(props.endTime);

  if (!start.isValid() || !end.isValid()) return "Invalid date";

  let diff = end.diff(start); // in ms
  if (diff < 0) diff = 0; // prevent negative

  const dur = dayjs.duration(diff);

  const days = dur.days();
  const hours = dur.hours();
  const minutes = dur.minutes();

  let result = [];

  if (days > 0) result.push(`${days}ថ្ងៃ`);
  if (hours > 0) result.push(`${hours}ម៉ោង`);
  if (minutes > 0) result.push(`${minutes}នាទី`);

  if (result.length === 0) {
    result.push(`${dur.seconds()}វិនាទី`);
  }

  return result.join(" ");
});
</script>

<template>
  <span>{{ readableDuration }}</span>
</template>
