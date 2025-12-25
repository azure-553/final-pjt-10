<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { Star, Heart, CornerDownRight, User } from "lucide-vue-next";
import { useAuthStore } from "@/stores/auth";
import { createComment } from "@/api/books";
import type { Review, Comment } from "@/types";

const props = defineProps<{
  review: Review;
  currentUser?: { username?: string } | null;
}>();

const emit = defineEmits<{
  "comment-added": [reviewId: number, comment: Comment];
}>();

const router = useRouter();
const authStore = useAuthStore();

const newCommentContent = ref(props.review.newCommentContent || "");
const isSubmittingComment = ref(props.review.isSubmittingComment || false);

const formatDate = (dateStr: string) => new Date(dateStr).toLocaleDateString();
const formatTime = (dateStr: string) => {
  const date = new Date(dateStr);
  return `${date.getHours()}:${date.getMinutes().toString().padStart(2, "0")}`;
};

const submitComment = async () => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    router.push("/auth");
    return;
  }

  const content = newCommentContent.value.trim();
  if (!content) return;

  try {
    isSubmittingComment.value = true;
    const newComment = await createComment({
      review: props.review.id,
      content: content,
    });

    newCommentContent.value = "";
    emit("comment-added", props.review.id, newComment as unknown as Comment);
  } catch (err) {
    console.error("댓글 작성 실패", err);
    alert("댓글 등록 중 오류가 발생했습니다.");
  } finally {
    isSubmittingComment.value = false;
  }
};
</script>

<template>
  <div class="rounded-2xl overflow-hidden shadow-lg transition-all">
    <div class="p-6 bg-[#312E81] border border-indigo-500/20">
      <div class="flex justify-between items-start mb-4">
        <div class="flex items-center gap-3">
          <div
            class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-indigo-400 flex items-center justify-center text-white font-bold shadow-sm"
          >
            {{ review.author_name[0] }}
          </div>
          <div>
            <div class="text-white font-bold text-sm">
              {{ review.author_name }}
            </div>
            <div class="text-xs text-indigo-200">
              {{ formatDate(review.created_at) }}
            </div>
          </div>
        </div>
        <div class="flex gap-0.5">
          <Star
            v-for="n in 5"
            :key="n"
            class="w-4 h-4"
            :class="
              n * 2 <= review.rating
                ? 'text-yellow-400 fill-yellow-400'
                : 'text-indigo-900/50'
            "
          />
        </div>
      </div>

      <p class="text-indigo-50 leading-relaxed mb-4 whitespace-pre-wrap">
        {{ review.content }}
      </p>

      <div class="flex items-center gap-4 pt-4 border-t border-indigo-400/20">
        <button
          class="flex items-center gap-1.5 text-xs font-medium text-indigo-200 hover:text-white transition-colors"
        >
          <Heart
            class="w-4 h-4"
            :class="review.is_liked ? 'fill-pink-400 text-pink-400' : ''"
          />
          좋아요 {{ review.like_count }}
        </button>
        <div
          class="flex items-center gap-1.5 text-xs font-medium text-indigo-200"
        >
          <CornerDownRight class="w-4 h-4" />
          댓글 {{ review.comments ? review.comments.length : 0 }}
        </div>
      </div>
    </div>

    <div class="bg-[#1E293B] border-t border-white/5 p-4">
      <div
        v-if="review.comments && review.comments.length > 0"
        class="space-y-3 mb-4"
      >
        <div
          v-for="comment in review.comments"
          :key="comment.id"
          class="flex gap-3 group"
        >
          <div
            class="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-1"
          >
            <User class="w-4 h-4" />
          </div>

          <div class="flex-1">
            <div class="flex items-baseline gap-2 mb-1">
              <span class="text-sm font-bold text-slate-200">{{
                comment.author_name
              }}</span>
              <span class="text-xs text-slate-500">{{
                formatTime(comment.created_at)
              }}</span>
            </div>
            <p class="text-sm text-slate-300 leading-relaxed">
              {{ comment.content }}
            </p>
          </div>
        </div>
      </div>

      <div v-else class="text-xs text-slate-600 mb-4 px-1">
        아직 댓글이 없습니다.
      </div>

      <div class="flex items-center gap-2 mt-2">
        <div
          class="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
        >
          {{
            currentUser?.username?.[0] || authStore.user?.username?.[0] || "U"
          }}
        </div>
        <div class="flex-1 relative">
          <input
            v-model="newCommentContent"
            @keyup.enter="submitComment"
            type="text"
            placeholder="댓글을 입력하세요..."
            class="w-full bg-[#0F172A] border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 transition-colors pr-10"
          />
          <button
            @click="submitComment"
            :disabled="isSubmittingComment"
            class="absolute right-1.5 top-1.5 w-7 h-7 rounded-full bg-indigo-600 hover:bg-indigo-500 flex items-center justify-center text-white transition-colors disabled:opacity-50"
          >
            <CornerDownRight class="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
