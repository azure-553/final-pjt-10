<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { Star, Heart, CornerDownRight, User, X, Check } from "lucide-vue-next";
import { useAuthStore } from "@/stores/auth";
import {
  createComment,
  updateComment,
  deleteComment,
  updateReview,
  deleteReview,
  toggleReviewLike,
} from "@/api/books";
import type { Review, Comment } from "@/types";

const props = defineProps<{
  review: Review;
  currentUser?: { username?: string } | null;
}>();

const emit = defineEmits<{
  "comment-added": [reviewId: number, comment: Comment];
  "comment-updated": [reviewId: number, comment: Comment];
  "comment-deleted": [reviewId: number, commentId: number];
  "review-updated": [review: Review];
  "review-deleted": [reviewId: number];
  "review-liked": [reviewId: number, isLiked: boolean, likeCount: number];
}>();

const router = useRouter();
const authStore = useAuthStore();

const newCommentContent = ref(props.review.newCommentContent || "");
const isSubmittingComment = ref(props.review.isSubmittingComment || false);

const isEditing = ref(false);
const editContent = ref(props.review.content);
const editRating = ref(props.review.rating);
const isUpdating = ref(false);
const isDeleting = ref(false);
const isLiking = ref(false);

const editingCommentId = ref<number | null>(null);
const editCommentContent = ref("");
const isUpdatingComment = ref(false);
const isDeletingComment = ref(false);
const deletingCommentId = ref<number | null>(null);

const isOwner = computed(() => {
  const currentUsername =
    props.currentUser?.username || authStore.user?.username;
  return currentUsername === props.review.author_name;
});

const isCommentOwner = (comment: Comment) => {
  const currentUsername =
    props.currentUser?.username || authStore.user?.username;
  return currentUsername === comment.author_name;
};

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

const startEdit = () => {
  isEditing.value = true;
  editContent.value = props.review.content;
  editRating.value = props.review.rating;
};

const cancelEdit = () => {
  isEditing.value = false;
  editContent.value = props.review.content;
  editRating.value = props.review.rating;
};

const submitEdit = async () => {
  if (!editContent.value.trim()) {
    alert("내용을 입력해주세요.");
    return;
  }
  if (editRating.value === 0) {
    alert("평점을 선택해주세요.");
    return;
  }

  try {
    isUpdating.value = true;
    const updatedReview = await updateReview(props.review.id, {
      book: props.review.book,
      content: editContent.value,
      rating: editRating.value,
    });

    isEditing.value = false;
    emit("review-updated", updatedReview);
  } catch (err: any) {
    console.error("리뷰 수정 실패", err);
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("리뷰 수정에 실패했습니다.");
    }
  } finally {
    isUpdating.value = false;
  }
};

const handleDelete = async () => {
  if (!confirm("정말 이 리뷰를 삭제하시겠습니까?")) {
    return;
  }

  try {
    isDeleting.value = true;
    await deleteReview(props.review.id);
    emit("review-deleted", props.review.id);
    alert("리뷰가 삭제되었습니다.");
  } catch (err: any) {
    console.error("리뷰 삭제 실패", err);
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("리뷰 삭제에 실패했습니다.");
    }
  } finally {
    isDeleting.value = false;
  }
};

const handleLike = async () => {
  if (!authStore.isAuthenticated) {
    alert("로그인이 필요한 서비스입니다.");
    router.push("/auth");
    return;
  }

  try {
    isLiking.value = true;
    const response = await toggleReviewLike(props.review.id);
    const isLiked = response.status === "liked";
    emit("review-liked", props.review.id, isLiked, response.like_count);
  } catch (err: any) {
    console.error("좋아요 처리 실패", err);
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("좋아요 처리 중 오류가 발생했습니다.");
    }
  } finally {
    isLiking.value = false;
  }
};

const startEditComment = (comment: Comment) => {
  editingCommentId.value = comment.id;
  editCommentContent.value = comment.content;
};

const cancelEditComment = () => {
  editingCommentId.value = null;
  editCommentContent.value = "";
};

const submitEditComment = async (comment: Comment) => {
  if (!editCommentContent.value.trim()) {
    alert("내용을 입력해주세요.");
    return;
  }

  try {
    isUpdatingComment.value = true;
    const updatedComment = await updateComment(comment.id, {
      content: editCommentContent.value,
      review: props.review.id,
    });

    editingCommentId.value = null;
    editCommentContent.value = "";
    emit(
      "comment-updated",
      props.review.id,
      updatedComment as unknown as Comment
    );
  } catch (err: any) {
    console.error("댓글 수정 실패", err);
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("댓글 수정에 실패했습니다.");
    }
  } finally {
    isUpdatingComment.value = false;
  }
};

const handleDeleteComment = async (commentId: number) => {
  if (!confirm("정말 이 댓글을 삭제하시겠습니까?")) {
    return;
  }

  try {
    deletingCommentId.value = commentId;
    isDeletingComment.value = true;
    await deleteComment(commentId);
    emit("comment-deleted", props.review.id, commentId);
  } catch (err: any) {
    console.error("댓글 삭제 실패", err);
    if (err.response && err.response.data && Array.isArray(err.response.data)) {
      alert(err.response.data[0]);
    } else {
      alert("댓글 삭제에 실패했습니다.");
    }
  } finally {
    isDeletingComment.value = false;
    deletingCommentId.value = null;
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
        <div class="flex items-center gap-2">
          <div class="flex gap-0.5">
            <Star
              v-for="n in 5"
              :key="n"
              class="w-4 h-4"
              :class="
                n * 2 <= (isEditing ? editRating : review.rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-slate-600'
              "
            />
          </div>
          <div v-if="isOwner && !isEditing" class="flex gap-2">
            <button
              @click="startEdit"
              class="px-2 py-1 text-xs text-indigo-200 hover:text-white hover:bg-indigo-600/20 rounded transition-colors"
            >
              수정
            </button>
            <button
              @click="handleDelete"
              :disabled="isDeleting"
              class="px-2 py-1 text-xs text-indigo-200 hover:text-red-400 hover:bg-red-600/20 rounded transition-colors disabled:opacity-50"
            >
              삭제
            </button>
          </div>
        </div>
      </div>

      <div v-if="!isEditing">
        <p class="text-indigo-50 leading-relaxed mb-4 whitespace-pre-wrap">
          {{ review.content }}
        </p>
      </div>
      <div v-else class="mb-4">
        <div class="mb-3">
          <div class="mb-2 text-xs text-slate-400 font-medium">평점 선택</div>
          <div class="flex gap-1">
            <button
              v-for="star in 5"
              :key="star"
              @click="editRating = star * 2"
              class="hover:scale-110 transition-transform"
            >
              <Star
                class="w-5 h-5"
                :class="
                  star * 2 <= editRating
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-slate-600'
                "
              />
            </button>
          </div>
        </div>
        <textarea
          v-model="editContent"
          placeholder="리뷰 내용을 입력하세요."
          class="w-full bg-[#0F172A] rounded-xl p-4 text-white placeholder:text-slate-500 outline-none border border-white/10 focus:border-cyan-500/50 transition-colors min-h-[120px] resize-none"
        ></textarea>
        <div class="flex gap-2 mt-3">
          <button
            @click="submitEdit"
            :disabled="isUpdating"
            class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <Check class="w-4 h-4" />
            저장
          </button>
          <button
            @click="cancelEdit"
            :disabled="isUpdating"
            class="px-4 py-2 rounded-lg border border-white/20 text-slate-300 hover:bg-white/5 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            <X class="w-4 h-4" />
            취소
          </button>
        </div>
      </div>

      <div class="flex items-center gap-4 pt-4 border-t border-indigo-400/20">
        <button
          @click="handleLike"
          :disabled="isLiking"
          class="flex items-center gap-1.5 text-xs font-medium text-indigo-200 hover:text-white transition-colors disabled:opacity-50"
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
            <div class="flex items-baseline justify-between mb-1">
              <div class="flex items-baseline gap-2">
                <span class="text-sm font-bold text-slate-200">{{
                  comment.author_name
                }}</span>
                <span class="text-xs text-slate-500">{{
                  formatTime(comment.created_at)
                }}</span>
              </div>
              <div
                v-if="
                  isCommentOwner(comment) && editingCommentId !== comment.id
                "
                class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <button
                  @click="startEditComment(comment)"
                  class="px-2 py-1 text-xs text-slate-400 hover:text-indigo-300 hover:bg-indigo-600/20 rounded transition-colors"
                >
                  수정
                </button>
                <button
                  @click="handleDeleteComment(comment.id)"
                  :disabled="
                    isDeletingComment && deletingCommentId === comment.id
                  "
                  class="px-2 py-1 text-xs text-slate-400 hover:text-red-400 hover:bg-red-600/20 rounded transition-colors disabled:opacity-50"
                >
                  삭제
                </button>
              </div>
            </div>
            <div v-if="editingCommentId === comment.id" class="mb-2">
              <textarea
                v-model="editCommentContent"
                placeholder="댓글 내용을 입력하세요."
                class="w-full bg-[#0F172A] rounded-xl p-3 text-sm text-white placeholder:text-slate-500 outline-none border border-white/10 focus:border-cyan-500/50 transition-colors min-h-[80px] resize-none"
              ></textarea>
              <div class="flex gap-2 mt-2">
                <button
                  @click="submitEditComment(comment)"
                  :disabled="isUpdatingComment"
                  class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors disabled:opacity-50 flex items-center gap-1.5"
                >
                  <Check class="w-3 h-3" />
                  저장
                </button>
                <button
                  @click="cancelEditComment"
                  :disabled="isUpdatingComment"
                  class="px-3 py-1.5 rounded-lg border border-white/20 text-slate-300 hover:bg-white/5 transition-colors disabled:opacity-50 flex items-center gap-1.5"
                >
                  <X class="w-3 h-3" />
                  취소
                </button>
              </div>
            </div>
            <p
              v-else
              class="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap"
            >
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
