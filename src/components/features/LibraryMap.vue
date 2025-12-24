<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import { Crosshair, BookOpen } from "lucide-vue-next";
import type { Library } from "@/types";

// Props & Emits
const props = defineProps<{
  libraries: Library[];
  highlightedId?: number | null; // 외부에서 하이라이트할 도서관 ID
}>();

const emit = defineEmits<{
  (e: "location-update", location: { lat: number; lng: number }): void;
  (e: "library-hover", libraryId: number | null): void;
  (e: "library-click", libraryId: number): void;
}>();

// State
const mapDiv = ref<HTMLElement | null>(null);
const mapLoaded = ref(false);
const mapError = ref(false);

// Google Maps 인스턴스
let map: google.maps.Map | null = null;
let MarkerClass: typeof google.maps.AdvancedMarkerElement | null = null;
let currentLocationMarker: google.maps.AdvancedMarkerElement | null = null;
const libraryMarkers: Map<number, { marker: google.maps.AdvancedMarkerElement; element: HTMLElement }> = new Map();

// 다크모드 맵 스타일
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0f172a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#64748b" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#6366f1" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1e293b" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#334155" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#020617" }] },
];

// 현재 위치 가져오기
const getCurrentPosition = (): Promise<{ lat: number; lng: number }> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({ lat: 37.5665, lng: 126.978 });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve({ lat: 37.5665, lng: 126.978 }),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  });
};

// 현재 위치 마커 생성/업데이트
const updateMyLocationMarker = (lat: number, lng: number) => {
  if (!map || !MarkerClass) return;

  if (currentLocationMarker) {
    currentLocationMarker.map = null;
  }

  const content = document.createElement("div");
  content.className = "my-location-marker";
  content.innerHTML = `
    <div class="pulse-ring"></div>
    <div class="center-dot"></div>
  `;

  currentLocationMarker = new MarkerClass({
    map,
    position: { lat, lng },
    title: "현재 위치",
    content,
  });
};

// 도서관 마커 생성
const createLibraryMarker = (library: Library, index: number) => {
  if (!map || !MarkerClass) return;

  const content = document.createElement("div");
  content.className = "library-marker";
  content.dataset.id = String(library.id);
  content.innerHTML = `
    <div class="name-tooltip">${library.name}</div>
    <div class="marker-bg">
      <span class="marker-number">${index + 1}</span>
    </div>
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
    ${library.distance ? `<span class="distance-label">${library.distance}</span>` : ""}
  `;

  // 호버 이벤트
  content.addEventListener("mouseenter", () => {
    emit("library-hover", library.id);
  });
  content.addEventListener("mouseleave", () => {
    emit("library-hover", null);
  });

  const marker = new MarkerClass({
    map,
    position: { lat: library.lat, lng: library.lng },
    title: library.name,
    content,
  });

  marker.addListener("click", () => {
    map?.panTo({ lat: library.lat, lng: library.lng });
    map?.setZoom(16);
    emit("library-click", library.id);
  });

  libraryMarkers.set(library.id, { marker, element: content });
};

// 마커 하이라이트 업데이트
const updateHighlight = (highlightedId: number | null) => {
  libraryMarkers.forEach(({ element }, id) => {
    if (id === highlightedId) {
      element.classList.add("highlighted");
    } else {
      element.classList.remove("highlighted");
    }
  });
};

// highlightedId 변경 감지
watch(() => props.highlightedId, (newId) => {
  updateHighlight(newId ?? null);
});

// 도서관 마커 전체 업데이트
const updateLibraryMarkers = () => {
  // 기존 마커 제거
  libraryMarkers.forEach(({ marker }) => (marker.map = null));
  libraryMarkers.clear();

  // 새 마커 생성
  props.libraries.forEach((lib, index) => createLibraryMarker(lib, index));
};

// libraries 변경 감지
watch(() => props.libraries, updateLibraryMarkers, { deep: true });

// API 설정
setOptions({
  key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  version: "weekly",
  language: "ko",
  region: "KR",
});

// 초기화
onMounted(async () => {
  try {
    const [mapsLib, markerLib] = await Promise.all([
      importLibrary("maps") as Promise<google.maps.MapsLibrary>,
      importLibrary("marker") as Promise<google.maps.MarkerLibrary>,
    ]);

    MarkerClass = markerLib.AdvancedMarkerElement;

    const position = await getCurrentPosition();
    emit("location-update", position);

    if (mapDiv.value) {
      map = new mapsLib.Map(mapDiv.value, {
        center: position,
        zoom: 14,
        styles: darkMapStyle,
        disableDefaultUI: true,
        backgroundColor: "#0f172a",
        mapId: "DEMO_MAP_ID",
      });

      updateMyLocationMarker(position.lat, position.lng);
      updateLibraryMarkers();
      mapLoaded.value = true;
    }
  } catch (e) {
    console.error("Google Maps 로드 실패:", e);
    mapError.value = true;
  }
});

// 내 위치로 이동
const moveToMyLocation = async () => {
  const position = await getCurrentPosition();
  if (map) {
    map.panTo(position);
    map.setZoom(15);
  }
  updateMyLocationMarker(position.lat, position.lng);
  emit("location-update", position);
};

// 특정 도서관으로 이동 (외부에서 호출 가능)
const focusLibrary = (libraryId: number) => {
  const data = libraryMarkers.get(libraryId);
  if (data && map) {
    const lib = props.libraries.find((l) => l.id === libraryId);
    if (lib) {
      map.panTo({ lat: lib.lat, lng: lib.lng });
      map.setZoom(16);
    }
  }
};

defineExpose({ focusLibrary });
</script>

<template>
  <div class="relative w-full h-full">
    <!-- 지도 컨테이너 -->
    <div ref="mapDiv" class="w-full h-full rounded-[20px]" />

    <!-- Fallback UI (로드 실패 시) -->
    <div
      v-if="mapError"
      class="absolute inset-0 rounded-[20px] flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800"
    >
      <div class="absolute inset-0 grid-bg opacity-30" />
      
      <div class="relative">
        <div class="absolute -inset-4 rounded-full bg-cyan-500/30 animate-ping" />
        <div class="w-4 h-4 rounded-full bg-cyan-400 shadow-glow-cyan" />
      </div>

      <div
        v-for="(lib, i) in libraries"
        :key="lib.id"
        class="absolute"
        :style="{ left: `${15 + i * 18}%`, top: `${25 + (i % 3) * 25}%` }"
      >
        <div class="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center shadow-glow-indigo">
          <BookOpen class="w-5 h-5 text-white" />
        </div>
      </div>
    </div>

    <!-- 내 위치 버튼 -->
    <button
      @click="moveToMyLocation"
      class="absolute bottom-4 left-4 p-2.5 rounded-full bg-indigo-600/80 text-white shadow-lg hover:bg-indigo-500 hover:scale-110 active:scale-95 transition-all z-10 backdrop-blur-sm border border-white/10"
      title="내 위치로 이동"
    >
      <Crosshair class="w-4 h-4" />
    </button>
  </div>
</template>

<style scoped>
.grid-bg {
  background:
    repeating-linear-gradient(0deg, transparent, transparent 50px, rgba(100, 116, 139, 0.1) 50px, rgba(100, 116, 139, 0.1) 51px),
    repeating-linear-gradient(90deg, transparent, transparent 50px, rgba(100, 116, 139, 0.1) 50px, rgba(100, 116, 139, 0.1) 51px);
}

.shadow-glow-cyan {
  box-shadow: 0 0 20px rgba(6, 182, 212, 0.8), 0 0 40px rgba(6, 182, 212, 0.4);
}

.shadow-glow-indigo {
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.5);
}

/* 현재 위치 마커 */
:deep(.my-location-marker) {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.pulse-ring) {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(6, 182, 212, 0.25);
  animation: pulse 2s ease-out infinite;
}

:deep(.center-dot) {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #06b6d4;
  border: 3px solid white;
  box-shadow: 0 0 15px rgba(6, 182, 212, 0.8);
}

/* 도서관 마커 */
:deep(.library-marker) {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
}

:deep(.library-marker:hover),
:deep(.library-marker.highlighted) {
  transform: scale(1.2);
  z-index: 100 !important;
}

:deep(.library-marker:hover .name-tooltip),
:deep(.library-marker.highlighted .name-tooltip) {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
  pointer-events: auto;
}

:deep(.library-marker:hover .marker-bg),
:deep(.library-marker.highlighted .marker-bg) {
  background: linear-gradient(135deg, #e2e8f0, #cbd5e1);
  box-shadow: 0 0 25px rgba(226, 232, 240, 0.8), 0 4px 15px rgba(0, 0, 0, 0.4);
}

/* 도서관 이름 툴팁 */
:deep(.name-tooltip) {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(5px);
  padding: 6px 10px;
  background: rgba(15, 23, 42, 0.95);
  color: white;
  font-size: 11px;
  font-weight: 600;
  border-radius: 6px;
  white-space: nowrap;
  border: 1px solid rgba(226, 232, 240, 0.6);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  opacity: 0;
  pointer-events: none;
  transition: all 0.2s ease;
  z-index: 10;
}

:deep(.name-tooltip::after) {
  content: "";
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 5px solid transparent;
  border-top-color: rgba(15, 23, 42, 0.95);
}

/* 마커 배경 */
:deep(.marker-bg) {
  position: absolute;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.5), 0 3px 10px rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

/* 마커 번호 */
:deep(.marker-number) {
  position: absolute;
  top: -6px;
  right: -6px;
  width: 18px;
  height: 18px;
  background: #06b6d4;
  color: white;
  font-size: 10px;
  font-weight: 700;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #0f172a;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

:deep(.library-marker svg) {
  position: relative;
  z-index: 1;
}

:deep(.distance-label) {
  position: absolute;
  top: 100%;
  margin-top: 4px;
  padding: 2px 6px;
  background: rgba(15, 23, 42, 0.9);
  color: white;
  font-size: 10px;
  font-weight: 600;
  border-radius: 4px;
  white-space: nowrap;
  border: 1px solid rgba(99, 102, 241, 0.3);
}

@keyframes pulse {
  0% { transform: scale(0.8); opacity: 1; }
  100% { transform: scale(2); opacity: 0; }
}
</style>
