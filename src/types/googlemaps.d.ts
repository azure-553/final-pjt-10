declare namespace google {
  namespace maps {
    class Map {
      constructor(mapDiv: HTMLElement | null, opts?: MapOptions);
      panTo(latLng: LatLng | LatLngLiteral): void;
      setZoom(zoom: number): void;
      setCenter(latLng: LatLng | LatLngLiteral): void;
    }

    interface MapOptions {
      center?: LatLng | LatLngLiteral;
      zoom?: number;
      styles?: MapTypeStyle[];
      disableDefaultUI?: boolean;
      backgroundColor?: string;
      mapId?: string;
    }

    interface LatLng {
      lat(): number;
      lng(): number;
    }

    interface LatLngLiteral {
      lat: number;
      lng: number;
    }

    interface MapTypeStyle {
      elementType?: string;
      featureType?: string;
      stylers?: Array<Record<string, unknown>>;
    }

    class AdvancedMarkerElement {
      constructor(opts: {
        map: Map | null;
        position: LatLngLiteral;
        title?: string;
        content?: HTMLElement;
      });
      map: Map | null;
      addListener(event: string, handler: () => void): void;
    }

    // 라이브러리 타입
    interface MapsLibrary {
      Map: typeof Map;
    }

    interface MarkerLibrary {
      AdvancedMarkerElement: typeof AdvancedMarkerElement;
    }
  }
}

// @googlemaps/js-api-loader 타입 확장 (v2 함수형 API)
declare module "@googlemaps/js-api-loader" {
  interface LoaderOptions {
    key: string;
    version?: string;
    language?: string;
    region?: string;
  }

  export function setOptions(options: LoaderOptions): void;
  export function importLibrary(
    library: "maps"
  ): Promise<google.maps.MapsLibrary>;
  export function importLibrary(
    library: "marker"
  ): Promise<google.maps.MarkerLibrary>;
  export function importLibrary(library: string): Promise<unknown>;
}
