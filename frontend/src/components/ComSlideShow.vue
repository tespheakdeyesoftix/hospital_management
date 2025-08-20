<template>
  
  <Swiper
    :modules="modules"
    :effect="'fade'"
    :autoplay="{ delay: 3000, disableOnInteraction: false }"
    :loop="true"
    class="mySwiper"
  >
     <SwiperSlide
      v-for="(slide, index) in setting?.slideshow_photo"
      :key="index"
    >
    
      <img
        v-if="slide.photo"
        :src="slide.photo"
        alt="slide"
        style="width: 100%; height: calc(100vh - 240px); object-fit: cover; border-radius: 15px;"
      />
    </SwiperSlide>
  </Swiper>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

import { Autoplay, EffectFade } from 'swiper/modules';
import { ref } from 'vue';
const height = ref("500px")
const modules = [Autoplay, EffectFade];
const setting =ref( app.setting?.queue_setting);

</script>



<style scoped>
.mySwiper {
  width: 100%;

}
</style>
