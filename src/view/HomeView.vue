<script setup lang="ts">
  import { useRouter } from 'vue-router';
  import MeshBackground from '@/components/design-system/MeshBackground.vue';
  import AISearchBar from '@/components/features/AISearchBar.vue';
  
  const router = useRouter();
  
  const handleProfileClick = () => {
    console.log('Profile clicked');
  };
  
  const handleDesignSystemClick = () => {
    router.push('/design-system');
  };
  
  // 2. 검색 이벤트 핸들러 추가
  const handleSearch = (query: string) => {
    console.log('검색어 입력:', query);
    // 예: router.push({ path: '/search', query: { q: query } }); 
    // 나중에 검색 결과 페이지로 이동하는 로직을 여기에 작성하면 됩니다.
  };
  </script>
  
  <template>
    <div class="min-h-screen bg-[#0F172A] relative overflow-x-hidden font-sans">
      
      <MeshBackground />
  
      <div class="relative z-10">
        <main class="pt-32 px-8 pb-16">
          <div class="max-w-7xl mx-auto">
            
            <div class="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <h2 class="text-5xl font-bold text-white mb-4 tracking-tight">
                당신의 다음 
                <span class="block mt-2 bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  통찰을 발견하세요
                </span>
              </h2>
              <p class="text-slate-300 text-lg tracking-tight">
                AI가 당신의 취향을 분석해 딱 맞는 실마리를 찾아드려요
              </p>
            </div>
  
            <AISearchBar @search="handleSearch" />
  
            </div>
        </main>
      </div>
    </div>
  </template>