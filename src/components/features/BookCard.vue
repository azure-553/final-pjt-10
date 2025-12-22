<script setup lang="ts">
    import { Star, TrendingUp } from 'lucide-vue-next';
    import type { Book } from '@/types';
    
    defineProps<{
      book: Book;
      index: number;
    }>();
    
    const emit = defineEmits<{
      (e: 'click', book: Book): void
    }>();
    </script>
    
    <template>
      <div 
        @click="emit('click', book)"
        class="group relative flex-shrink-0 w-[200px] cursor-pointer"
      >
        <div 
            class="relative rounded-2xl overflow-hidden aspect-[2/3] mb-4 transition-all duration-300"
            :class="[
            book.isPopular 
              ? 'border-2 border-[#C4B5FD]' 
              : 'border border-white/10'
          ]"
        >
          <img 
            :src="book.cover" 
            :alt="book.title"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
    
          <div 
            v-if="book.isPopular"
            class="absolute top-3 right-3 px-2 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center gap-1 shadow-lg"
          >
            <TrendingUp class="w-3 h-3 text-white" />
            <span class="text-[10px] font-bold text-white uppercase tracking-wider">인기 급상승</span>
          </div>
        </div>
    
        <div class="space-y-1">
          <h3 class="text-white font-medium truncate group-hover:text-cyan-400 transition-colors">
            {{ book.title }}
          </h3>
          <p class="text-sm text-slate-400 truncate">{{ book.author }}</p>
          <div class="flex items-center gap-1">
            <Star class="w-3 h-3 text-yellow-400 fill-yellow-400" />
            <span class="text-xs text-slate-300">{{ book.rating }}</span>
          </div>
        </div>
      </div>
    </template>