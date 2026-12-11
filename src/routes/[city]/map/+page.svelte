<script>
  import { onDestroy, onMount } from "svelte";
  import { browser } from "$app/environment";
  import "maplibre-gl/dist/maplibre-gl.css";
  import gsap from "gsap";
  import Viewtoggle from "$lib/components/molecules/Viewtoggle.svelte";
  import * as maplibregl from "maplibre-gl";
  import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
  import { slugify } from "$lib/slugify.js";
  import { selectedStandard, statusChecker } from "$lib/relatives.js";
  import { getAqiColor } from "$lib/aqiColor.js";
  import DatePicker from "$lib/components/molecules/DatePicker.svelte";
  import Legend from "$lib/components/molecules/Legend.svelte";
  import Relatives from "$lib/components/molecules/Relatives.svelte";
  import HighMeasurements from "$lib/components/molecules/HighMeasurements.svelte";

  if (browser) {
    maplibregl.setWorkerUrl(maplibreWorkerUrl);
  }

  let { data } = $props();

  let samplingPoints = $derived(data.sampling_points || []);
  let selectedYear = $derived(data.selectedYear);
  let selectedMonth = $derived(data.selectedMonth);

  let mapContainer = $state(null);
  let map = $state(null);
  let activeMarkers = [];
  let markerGsapCtx = null;

  const lightStyle = "/positron.json";
  const darkStyle = "/dark_matter.json";

  const latestMeasurement = (measurements = []) => {
    const valid = measurements
      .filter(
        (entry) =>
          entry.value !== null &&
          entry.value !== "" &&
          Number.isFinite(Number(entry.value)),
      )
      .sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      );
    return valid.length > 0 ? valid[0] : null;
  };

  let points = $derived(
    (samplingPoints || []).filter((point) => {
      const lng = Number(point.longitude);
      const lat = Number(point.latitude);
      return Number.isFinite(lng) && Number.isFinite(lat);
    }),
  );

  function clearMarkerLayer() {
    if (markerGsapCtx) {
      markerGsapCtx.revert();
      markerGsapCtx = null;
    }
    activeMarkers.forEach((marker) => marker.remove());
    activeMarkers = [];
  }

  function syncMarkers(ModMaplibre) {
    if (!map) return;

    clearMarkerLayer();

    const MarkerConstructor = ModMaplibre?.Marker || maplibregl.Marker;

    markerGsapCtx = gsap.context(() => {
      points.forEach((point, index) => {
        const lng = Number(point.longitude);
        const lat = Number(point.latitude);
        const measurement = latestMeasurement(point.measurements);
        const measurementValue = measurement ? Number(measurement.value) : null;
        const locationName = point.location || point.code || "Sampling point";
        const slug = slugify(locationName);
        const status = statusChecker(measurementValue);
        const formattedValue = measurement
          ? measurementValue.toFixed(1)
          : "No data";
        const anchorName = `--point-${index}`;

        const wrapper = document.createElement("div");
        wrapper.className = "map-marker-wrapper";

        const group = document.createElement("div");
        group.className = "marker-group";

        const markerLink = document.createElement("a");
        markerLink.className = "map-point-marker";
        markerLink.href = `/${data.city?.slug}/detail/${slug}`;
        markerLink.setAttribute("data-status", status);
        markerLink.style.anchorName = anchorName;

        const dynamicColor = getAqiColor(measurementValue);
        if (dynamicColor) {
          markerLink.style.backgroundColor = dynamicColor;
          markerLink.style.boxShadow = `0 1px 5px ${dynamicColor}`;
        }

        const tooltip = document.createElement("a");
        tooltip.className = "marker-tooltip";
        tooltip.href = `/${data.city?.slug}/detail/${slug}`;
        tooltip.style.positionAnchor = anchorName;
        tooltip.innerHTML = `
          <strong>${locationName}</strong>
          <span>${formattedValue}</span>
        `;

        const srLabel = document.createElement("span");
        srLabel.className = "sr-only";
        srLabel.textContent = `${locationName}: ${formattedValue}`;

        markerLink.appendChild(srLabel);
        group.append(markerLink, tooltip);
        wrapper.appendChild(group);

        gsap.set(tooltip, {
          autoAlpha: 0,
          x: 10,
          scale: 0.97,
          transformOrigin: "right center",
        });

        let hideTimer = null;

        const cancelHide = () => {
          if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
          }
        };

        const openFlow = () => {
          cancelHide();
          wrapper.style.zIndex = "10000";
          group.style.zIndex = "10000";
          gsap.killTweensOf(tooltip);
          gsap.to(tooltip, {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            duration: 0.36,
            ease: "sine.out",
          });
          gsap.to(markerLink, {
            scale: 1.15,
            duration: 0.28,
            ease: "sine.out",
          });
        };

        const scheduleHide = () => {
          cancelHide();
          hideTimer = setTimeout(() => {
            gsap.killTweensOf(tooltip);
            gsap.to(tooltip, {
              autoAlpha: 0,
              x: 8,
              scale: 0.97,
              duration: 0.24,
              ease: "sine.inOut",
              onComplete: () => {
                wrapper.style.zIndex = "";
                group.style.zIndex = "";
              },
            });
            gsap.to(markerLink, {
              scale: 1,
              duration: 0.24,
              ease: "sine.inOut",
            });
          }, 140);
        };

        group.addEventListener("mouseenter", openFlow);
        group.addEventListener("mouseleave", scheduleHide);
        group.addEventListener("focusin", openFlow);
        group.addEventListener("focusout", (event) => {
          if (!group.contains(event.relatedTarget)) {
            scheduleHide();
          }
        });

        const marker = new MarkerConstructor({
          element: wrapper,
          anchor: "center",
        })
          .setLngLat([lng, lat])
          .addTo(map);

        activeMarkers.push(marker);
      });
    }, mapContainer);
  }

  onMount(async () => {
    const mod = await import("maplibre-gl");
    const ml = mod.default || mod;

    const MapConstructor = ml.Map || mod.Map;
    const NavControl = ml.NavigationControl || mod.NavigationControl;

    const cityLng = Number(data.city?.longitude);
    const cityLat = Number(data.city?.latitude);
    const defaultCenter = [
      Number.isFinite(cityLng) ? cityLng : -1.63,
      Number.isFinite(cityLat) ? cityLat : 6.68,
    ];

    map = new MapConstructor({
      container: mapContainer,
      style: document.documentElement.classList.contains("dark")
        ? darkStyle
        : lightStyle,
      center: defaultCenter,
      zoom: 11.5,
      cooperativeGestures: true,
    });

    if (NavControl) {
      map.addControl(new NavControl({ showCompass: false }), "top-right");
    }

    map.on("load", () => {
      map.resize();
      syncMarkers(ml);
    });
  });

  onDestroy(() => {
    clearMarkerLayer();
  });

  $effect(() => {
    const currentPoints = points;
    const _currentStandard = $selectedStandard;

    if (map && currentPoints) {
      syncMarkers(maplibregl);
    }
  });
</script>

<svelte:head>
  <title>{data.city?.name || "City"} Air Quality Map</title>
</svelte:head>

<main>
  <header class="map-header">
    <div>
      <h1>{data.city?.name}</h1>
      <p>Ghana, West Africa</p>
    </div>
    <DatePicker
      {selectedYear}
      {selectedMonth}
      availableYears={data.availableYears}
      availableMonthsByYear={data.availableMonthsByYear}
    />
  </header>

  <Viewtoggle />

  <section>
    <HighMeasurements
      sampling_points={data.sampling_points}
      previous_sampling_points={data.previous_sampling_points}
    />

    <div bind:this={mapContainer} class="map">
      <Relatives />
    </div>

    <div class="desktop-styles">
      <Legend />
    </div>

    <noscript>
      <ul>
        {#each points as point}
          {@const measurement = latestMeasurement(point.measurements)}
          {@const label = point.location || point.code || "Sampling point"}
          <li>
            <a href="/{data.city?.slug}/detail/{slugify(label)}">
              {label}: {measurement
                ? Number(measurement.value).toFixed(1)
                : "no measurement data"}
            </a>
          </li>
        {/each}
      </ul>
    </noscript>
  </section>
</main>

<style>
  main {
    position: relative;
    width: 100%;
    overflow: hidden;

    header.map-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-inline: var(--spacing-m);

      p {
        color: var(--text-secondary);
      }
    }

    section {
      padding-inline: var(--spacing-m);
      padding-top: var(--spacing-m);

      div.map {
        display: flex;
        justify-content: flex-end;
        align-items: flex-end;
        width: 100%;
        height: 57dvh;
        border-radius: var(--border-radius-m);
        overflow: hidden;
      }
    }
  }

  :global(.map-marker-wrapper) {
    width: var(--spacing-m);
    height: var(--spacing-m);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :global(.marker-group) {
    position: relative;
    width: var(--spacing-m);
    height: var(--spacing-m);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :global(.map-point-marker) {
    width: var(--spacing-m);
    height: var(--spacing-m);
    flex: none;
    background-color: var(--status-empty);
    border-radius: var(--border-radius-l);
    text-decoration: none;
    box-shadow: 0 1px 5px var(--status-empty);
    cursor: pointer;
    display: block;
    transition: filter 0.2s ease;
  }

  :global(.marker-group:hover .map-point-marker),
  :global(.marker-group:focus-within .map-point-marker) {
    filter: brightness(1.15) drop-shadow(0 0 4px var(--border-color));
  }

  :global(.marker-tooltip) {
    position: fixed;
    position-area: inline-start;
    position-try-fallbacks: flip-inline, flip-block;
    margin-inline-end: var(--spacing-s);
    padding: var(--spacing-xs) var(--spacing-s);
    border: 1px solid var(--border-color);
    border-radius: var(--border-radius-s);
    background-color: var(--background-secondary);
    color: var(--text-primary);
    text-decoration: none;
    box-shadow: 0 8px 24px var(--border-color);
    white-space: nowrap;
    cursor: pointer;
    z-index: 10000;
  }

  :global(.marker-tooltip strong),
  :global(.marker-tooltip span) {
    display: block;
  }

  :global(.marker-tooltip strong) {
    font-weight: 600;
    font-size: var(--font-size-xs);
  }

  :global(.marker-tooltip span) {
    font-size: var(--font-size-xs);
    color: var(--text-secondary);
  }

  :global(.sr-only) {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  :global(.map-point-marker[data-status="good"]) {
    background-color: var(--status-good);
    box-shadow: 0 1px 5px var(--status-good);
  }

  :global(.map-point-marker[data-status="medium"]) {
    background-color: var(--status-medium);
    box-shadow: 0 1px 5px var(--status-medium);
  }

  :global(.map-point-marker[data-status="high"]) {
    background-color: var(--status-high);
    box-shadow: 0 1px 5px var(--status-high);
  }

  :global(.map-point-marker[data-status="hazardous"]) {
    background-color: var(--status-hazardous);
    box-shadow: 0 1px 5px var(--status-hazardous);
  }

  div.desktop-styles {
    @media (min-width: 798px) {
      display: flex;
      flex-direction: row-reverse;
      justify-content: space-between;
    }
  }
</style>