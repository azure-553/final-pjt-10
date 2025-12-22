<script setup lang="ts">
    import { ArrowRight } from 'lucide-vue-next';
    import type { Category } from '@/types';
    
    defineProps<{
      category: Category;
      isSelected?: boolean;
    }>();
    
    const emit = defineEmits<{
      (e: 'click', id: number): void
    }>();
    </script>
    
    <template>
      <div 
        @click="emit('click', category.id)"
        class="group flex-shrink-0 w-[280px] p-6 rounded-2xl cursor-pointer transition-all duration-300 relative overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20"
      >
        <div class="absolute inset-0 backdrop-blur-md -z-10"></div>
    
        <div class="flex justify-between items-start mb-4">
          <div 
            class="w-12 h-12 rounded-full flex items-center justify-center shadow-lg bg-gradient-to-br transition-transform group-hover:scale-110"
            :class="category.icon" 
          >
            <span class="text-white font-bold text-lg opacity-80">#</span>
          </div>
    
          <div class="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:bg-white/20 group-hover:text-white transition-colors">
            <ArrowRight class="w-4 h-4" />
          </div>
        </div>
    
        <div>
          <h3 class="text-lg font-bold text-slate-200 group-hover:text-white mb-1 transition-colors">
            {{ category.title }}
          </h3>
          <p class="text-sm text-slate-400 group-hover:text-slate-300 mb-3 min-h-[1.25rem]">
            {{ category.description || 'AI가 추천하는 맞춤 컬렉션' }}
          </p>
          <div class="inline-block px-2 py-1 rounded-md bg-white/5 border border-white/5">
            <p class="text-xs text-cyan-400 font-mono font-medium">
              {{ category.count }}권의 실마리
            </p>
          </div>
        </div>
      </div>
    </template>