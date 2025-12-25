import { ref } from "vue";

export function useSearchInput() {
  const searchQuery = ref("");
  const isFocused = ref(false);

  const handleKeyPress = (e: KeyboardEvent, onSearch: () => void) => {
    if (e.key === "Enter") {
      onSearch();
    }
  };

  const reset = () => {
    searchQuery.value = "";
    isFocused.value = false;
  };

  return {
    searchQuery,
    isFocused,
    handleKeyPress,
    reset,
  };
}
