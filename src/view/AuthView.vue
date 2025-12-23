<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Eye, EyeOff, Sparkles, Mail, Lock, User } from "lucide-vue-next";
import { useAuthStore } from "@/stores/auth";

// Components
import MeshBackground from "@/components/design-system/MeshBackground.vue";

// State
const isLogin = ref(true);
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const rememberMe = ref(false);
const agreeTerms = ref(false);

// Form data
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const nickname = ref("");

// Focus states
const emailFocused = ref(false);
const passwordFocused = ref(false);
const confirmPasswordFocused = ref(false);
const nicknameFocused = ref(false);

const router = useRouter();
const authStore = useAuthStore();

// Actions
const handleSubmit = async (e: Event) => {
  e.preventDefault();

  if (isLogin.value) {
    try {
      await authStore.login({
        email: email.value,
        password: password.value
      });

      // 로그인 성공 시
      router.push('/');
    } catch (error: any) {
      console.error('로그인 에러:', error);
      let msg = '로그인에 실패했습니다.';
      if (error.non_field_errors) msg = error.non_field_errors[0];
      else if (error.detail) msg = error.detail;
      
      alert(msg);
    }
  } else {
    if (password.value !== confirmPassword.value) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }
    if (!agreeTerms.value) {
      alert('이용약관에 동의해주세요.');
      return;
    }

    try {
      await authStore.signup({
        email: email.value,
        username: nickname.value,
        password1: password.value,
        password2: confirmPassword.value
      });

      alert('회원가입이 완료되었습니다!');
      
      router.push('/'); 
      
    } catch (error: any) {
      let message = '회원가입 실패';
      
      if (typeof error === 'object' && error !== null) {
        // 첫 번째 에러 메시지만 추출
        const firstKey = Object.keys(error)[0];
        if (firstKey) {
          message = `${firstKey}: ${error[firstKey]}`;
        }
      } else {
        message = String(error);
      }
      alert(message);
    }
  }
};
</script>

<template>
  <div
    class="min-h-screen bg-[#0F172A] relative overflow-hidden flex items-center justify-center font-sans"
  >
    <MeshBackground />

    <div class="relative z-10 w-full px-4 md:px-8 py-16">
      <div class="max-w-md mx-auto">
        <div
          class="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700"
        >
          <div class="flex items-center justify-center gap-3 mb-4">
            <div
              class="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30"
            >
              <Sparkles class="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 class="text-4xl text-white mb-3 tracking-tight font-bold">
            Th<span class="text-cyan-400">Read</span>
          </h1>
          <p class="text-slate-400 tracking-tight">
            AI가 안내하는 당신만의 지적 여정
          </p>
        </div>

        <div
          class="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
        >
          <div
            class="rounded-2xl p-8"
            style="
              background: rgba(255, 255, 255, 0.05);
              backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.1);
            "
          >
            <div class="flex gap-2 mb-8">
              <button
                @click="isLogin = true"
                class="flex-1 py-3 rounded-xl transition-all font-medium tracking-tight"
                :style="{
                  background: isLogin
                    ? 'linear-gradient(135deg, #6366F1, #06B6D4)'
                    : 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  opacity: isLogin ? 1 : 0.7,
                }"
              >
                로그인
              </button>
              <button
                @click="isLogin = false"
                class="flex-1 py-3 rounded-xl transition-all font-medium tracking-tight"
                :style="{
                  background: !isLogin
                    ? 'linear-gradient(135deg, #6366F1, #06B6D4)'
                    : 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  opacity: !isLogin ? 1 : 0.7,
                }"
              >
                회원가입
              </button>
            </div>

            <Transition name="fade-slide" mode="out-in">
              <form
                v-if="isLogin"
                key="login"
                @submit="handleSubmit"
                class="space-y-6"
              >
                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >이메일 주소</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Mail class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="email"
                      v-model="email"
                      @focus="emailFocused = true"
                      @blur="emailFocused = false"
                      placeholder="example@thread.com"
                      required
                      class="w-full pl-12 pr-4 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: emailFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: emailFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >비밀번호</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Lock class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      :type="showPassword ? 'text' : 'password'"
                      v-model="password"
                      @focus="passwordFocused = true"
                      @blur="passwordFocused = false"
                      placeholder="••••••••"
                      required
                      class="w-full pl-12 pr-12 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: passwordFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: passwordFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                    <button
                      type="button"
                      @click="showPassword = !showPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 hover:text-white transition-colors"
                    >
                      <EyeOff v-if="showPassword" class="w-5 h-5" />
                      <Eye v-else class="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-between">
                  <label class="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      v-model="rememberMe"
                      class="w-4 h-4 rounded accent-cyan-500 bg-transparent border-white/20"
                    />
                    <span class="text-sm text-slate-300 tracking-tight"
                      >로그인 유지</span
                    >
                  </label>
                  <button
                    type="button"
                    class="text-sm text-cyan-400 hover:text-cyan-300 transition-colors tracking-tight"
                  >
                    비밀번호 찾기
                  </button>
                </div>

                <button
                  type="submit"
                  class="w-full py-4 rounded-xl text-white shadow-lg font-bold tracking-tight transform active:scale-95 transition-all hover:brightness-110"
                  style="
                    background: linear-gradient(135deg, #6366f1, #06b6d4);
                    box-shadow: 0 0 30px rgba(6, 182, 212, 0.3);
                  "
                >
                  로그인
                </button>
              </form>

              <form
                v-else
                key="signup"
                @submit="handleSubmit"
                class="space-y-6"
              >
                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >이메일 주소</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Mail class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="email"
                      v-model="email"
                      @focus="emailFocused = true"
                      @blur="emailFocused = false"
                      placeholder="example@thread.com"
                      required
                      class="w-full pl-12 pr-4 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: emailFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: emailFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >닉네임</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <User class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      v-model="nickname"
                      @focus="nicknameFocused = true"
                      @blur="nicknameFocused = false"
                      placeholder="김싸피"
                      required
                      class="w-full pl-12 pr-4 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: nicknameFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: nicknameFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                  </div>
                </div>

                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >비밀번호</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Lock class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      :type="showPassword ? 'text' : 'password'"
                      v-model="password"
                      @focus="passwordFocused = true"
                      @blur="passwordFocused = false"
                      placeholder="8자 이상 입력해주세요"
                      required
                      minlength="8"
                      class="w-full pl-12 pr-12 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: passwordFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: passwordFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                    <button
                      type="button"
                      @click="showPassword = !showPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 hover:text-white transition-colors"
                    >
                      <EyeOff v-if="showPassword" class="w-5 h-5" />
                      <Eye v-else class="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label class="block text-white mb-2 text-sm tracking-tight"
                    >비밀번호 확인</label
                  >
                  <div class="relative">
                    <div class="absolute left-4 top-1/2 -translate-y-1/2 z-10">
                      <Lock class="w-5 h-5 text-slate-400" />
                    </div>
                    <input
                      :type="showConfirmPassword ? 'text' : 'password'"
                      v-model="confirmPassword"
                      @focus="confirmPasswordFocused = true"
                      @blur="confirmPasswordFocused = false"
                      placeholder="비밀번호를 다시 입력해주세요"
                      required
                      class="w-full pl-12 pr-12 py-3 rounded-xl bg-transparent text-white placeholder:text-slate-500 outline-none transition-all"
                      :style="{
                        border: confirmPasswordFocused
                          ? '2px solid #06B6D4'
                          : '1px solid rgba(255, 255, 255, 0.1)',
                        boxShadow: confirmPasswordFocused
                          ? '0 0 20px rgba(6, 182, 212, 0.3)'
                          : 'none',
                      }"
                    />
                    <button
                      type="button"
                      @click="showConfirmPassword = !showConfirmPassword"
                      class="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-slate-400 hover:text-white transition-colors"
                    >
                      <EyeOff v-if="showConfirmPassword" class="w-5 h-5" />
                      <Eye v-else class="w-5 h-5" />
                    </button>
                  </div>
                  <p
                    v-if="confirmPassword && password !== confirmPassword"
                    class="text-sm text-red-400 mt-2 tracking-tight"
                  >
                    비밀번호가 일치하지 않습니다
                  </p>
                </div>

                <div>
                  <label class="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      v-model="agreeTerms"
                      required
                      class="w-4 h-4 rounded accent-cyan-500 mt-1 flex-shrink-0 bg-transparent border-white/20"
                    />
                    <span
                      class="text-sm text-slate-300 leading-relaxed tracking-tight"
                    >
                      <span class="text-cyan-400">이용약관</span> 및
                      <span class="text-cyan-400">개인정보처리방침</span>에
                      동의합니다
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  class="w-full py-4 rounded-xl text-white shadow-lg font-bold tracking-tight transform active:scale-95 transition-all hover:brightness-110"
                  style="
                    background: linear-gradient(135deg, #6366f1, #06b6d4);
                    box-shadow: 0 0 30px rgba(6, 182, 212, 0.3);
                  "
                >
                  계정 만들기
                </button>
              </form>
            </Transition>
          </div>
        </div>

        <p
          class="text-center text-slate-400 text-sm mt-8 tracking-tight animate-in fade-in slide-in-from-bottom-2 duration-700 delay-500"
        >
          ThRead와 함께 지적 탐험을 시작하세요
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 폼 전환 애니메이션 (Fade & Slide) */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>
