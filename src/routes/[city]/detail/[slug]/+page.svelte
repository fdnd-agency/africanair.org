<script>
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
  import { selectedStandard, standards } from '$lib/relatives.js';
  import { getAqiColor, getAqiGradientStops } from '$lib/aqiColor.js';

  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

  let { data } = $props();

  let figureElement = $state(null);
  let scrollContainerElement = $state(null);
  let chartSvgElement = $state(null);
  let linePathElement = $state(null);

  // Chart dimensions and layout settings
  const chartHeight = 200;
  const pointSpacing = 80;
  const horizontalPadding = 20;
  const verticalPadding = 20;
  const maxYValue = 100;
  const yAxisLabels = [60, 50, 40, 30, 20, 10, 0];

  // Sort measurements newest-first for the summary and history table
  const measurements = $derived(
    (data.measurements || [])
      .filter((item) => item.value !== null && item.value !== '' && Number.isFinite(Number(item.value)))
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  );

  const latestMeasurement = $derived(measurements[0]);

  // Reverse so the line graph runs chronologically from left to right
  const graphData = $derived([...measurements].reverse());

  const chartWidth = $derived(
    Math.max(500, horizontalPadding * 2 + Math.max(0, graphData.length - 1) * pointSpacing)
  );

  const gradientTopValue = $derived.by(() => {
    const active = standards[$selectedStandard] || standards.EU;
    return Math.max(maxYValue, active[2] * 1.5);
  });

  const lineGradientStops = $derived(
    getAqiGradientStops($selectedStandard, gradientTopValue, 24)
  );

  const linePath = $derived(buildSmoothCurvePath(graphData));

  function getPointX(index) {
    return horizontalPadding + index * pointSpacing;
  }

  function getPointY(value) {
    const drawableHeight = chartHeight - verticalPadding * 2;
    const normalizedRatio = Number(value) / maxYValue;
    return chartHeight - verticalPadding - normalizedRatio * drawableHeight;
  }

  function buildSmoothCurvePath(points) {
    if (points.length === 0) return '';

    let pathData = `M ${getPointX(0)},${getPointY(points[0].value)}`;

    for (let index = 1; index < points.length; index++) {
      const previousX = getPointX(index - 1);
      const previousY = getPointY(points[index - 1].value);
      const currentX = getPointX(index);
      const currentY = getPointY(points[index].value);
      const midpointX = previousX + (currentX - previousX) / 2;

      pathData += ` C ${midpointX},${previousY} ${midpointX},${currentY} ${currentX},${currentY}`;
    }

    return pathData;
  }

  function formatFullMonthYear(dateString) {
    const [year, month] = dateString.slice(0, 7).split('-').map(Number);
    return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(
      new Date(year, month - 1)
    );
  }

  function formatShortMonthYear(dateString) {
    const [year, month, day] = dateString.slice(0, 10).split('-').map(Number);
    const parsedDate =
      year && month ? new Date(year, month - 1, day || 1) : new Date(dateString);

    return new Intl.DateTimeFormat('en', { month: 'short', year: '2-digit' }).format(parsedDate);
  }

  function getAirQualityLevel(value) {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue)) return '-';
    if (numericValue < 21) return 'Good';
    if (numericValue < 42) return 'Medium';
    if (numericValue < 65) return 'High';
    return 'Hazardous';
  }

  $effect(() => {
    const pointCount = graphData.length;
    const currentPath = linePath;

    if (!figureElement || !scrollContainerElement || !chartSvgElement || !linePathElement || pointCount < 2 || !currentPath) {
      return;
    }

    const animationContext = gsap.context(() => {
      const pointElements = gsap.utils.toArray('.graph-point', chartSvgElement);
      const containerWidth = scrollContainerElement.clientWidth;
      const totalWidth = chartWidth;
      const hasHorizontalOverflow = totalWidth > containerWidth;

      if (!hasHorizontalOverflow) {
        gsap.set(linePathElement, { drawSVG: '0%' });
        gsap.set(pointElements, { scale: 0, opacity: 0, transformOrigin: 'center center' });

        gsap.to(linePathElement, {
          drawSVG: '100%',
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: figureElement,
            start: 'top 85%',
            once: true
          }
        });

        gsap.to(pointElements, {
          scale: 1,
          opacity: 1,
          duration: 0.25,
          stagger: 0.9 / Math.max(1, pointElements.length - 1),
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: figureElement,
            start: 'top 85%',
            once: true
          }
        });

        return;
      }

      const initialVisibleRatio = Math.min(
        1,
        Math.max(0.15, (containerWidth - horizontalPadding) / (totalWidth - horizontalPadding * 2))
      );
      const initialDrawPercentage = `${Math.round(initialVisibleRatio * 100)}%`;

      pointElements.forEach((dotElement, index) => {
        const pointX = getPointX(index);
        const isInitiallyVisible = pointX <= containerWidth;

        gsap.set(dotElement, {
          scale: isInitiallyVisible ? 1 : 0,
          opacity: isInitiallyVisible ? 1 : 0,
          transformOrigin: 'center center'
        });
      });

      gsap.set(linePathElement, { drawSVG: `0% ${initialDrawPercentage}` });

      const horizontalScrollTimeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: chartSvgElement,
          scroller: scrollContainerElement,
          horizontal: true,
          start: 'left left',
          end: 'right right',
          scrub: 0.35,
          invalidateOnRefresh: true
        }
      });

      horizontalScrollTimeline.to(linePathElement, {
        drawSVG: '0% 100%',
        duration: 1
      });

      pointElements.forEach((dotElement, index) => {
        const pointX = getPointX(index);
        if (pointX <= containerWidth) return;

        const scrollProgressAtPoint = Math.min(
          1,
          Math.max(0, (pointX - containerWidth) / (totalWidth - containerWidth))
        );

        horizontalScrollTimeline.to(
          dotElement,
          {
            scale: 1,
            opacity: 1,
            duration: 0.08,
            ease: 'back.out(2)'
          },
          Math.max(0, scrollProgressAtPoint - 0.05)
        );
      });
    }, figureElement);

    return () => animationContext.revert();
  });
</script>

<svelte:head>
  <title>{data.sampling_point?.location} | {data.city.name} | Africanair</title>
</svelte:head>

<section class="detail-page">
  <nav>
    <a href="/{data.city.slug}/map">{data.city.name}</a>
    <span>/</span>
    <span>{data.sampling_point?.location || data.sampling_point?.code}</span>
  </nav>

  <header>
    <h1>{data.sampling_point?.location}</h1>
    <p>{data.sampling_point?.description}</p>
  </header>

  {#if latestMeasurement}
    <section class="heading">
      <div>
        <p>Measured month</p>
        <p>{formatFullMonthYear(latestMeasurement.date)}</p>
      </div>
      <div>
        <p>Frequency</p>
        <p>Monthly</p>
      </div>
    </section>

    {#if graphData.length > 1}
      <figure bind:this={figureElement}>
        <figcaption>
          {#each yAxisLabels as tick}
            <span class="y-label">{tick}</span>
          {/each}
        </figcaption>

        <div class="graph-scroll-container" bind:this={scrollContainerElement}>
          <svg
            bind:this={chartSvgElement}
            width={chartWidth}
            height={chartHeight + 20}
            viewBox="0 0 {chartWidth} {chartHeight + 20}"
            class="line-graph"
          >
            <defs>
              <linearGradient id="aqi-line-gradient" x1="0%" y1="100%" x2="0%" y2="0%">
                {#each lineGradientStops as stop}
                  <stop offset={stop.offset} stop-color={stop.color} />
                {/each}
              </linearGradient>
            </defs>

            <path
              bind:this={linePathElement}
              d={linePath}
              class="graph-line"
              stroke="url(#aqi-line-gradient)"
            />
            {#each graphData as measurement, index}
              {@const dotColor = getAqiColor(measurement.value, $selectedStandard)}
              <circle
                cx={getPointX(index)}
                cy={getPointY(measurement.value)}
                r="4"
                fill={dotColor || 'var(--primary)'}
                class="graph-point"
              />
              <text
                x={getPointX(index)}
                y={chartHeight + 15}
                class="axis-label x-axis"
                text-anchor="middle"
              >
                {formatShortMonthYear(measurement.date)}
              </text>
            {/each}
          </svg>
        </div>
      </figure>
    {/if}

    <section class="history">
      <table class="history-table">
        <thead>
          <tr>
            <th>Month</th>
            <th>NO₂ (µg/m³)</th>
            <th>Level</th>
          </tr>
        </thead>
        <tbody>
          {#each measurements as measurement (measurement.id)}
            <tr>
              <td>{formatFullMonthYear(measurement.date)}</td>
              <td>{Number(measurement.value).toFixed(2)}</td>
              <td>{getAirQualityLevel(measurement.value)}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>
  {:else}
    <p class="empty-state">No measurements are available for this sampling point.</p>
  {/if}
</section>

<style>
  section.detail-page {
    padding: var(--spacing-2xl) var(--spacing-m);

    nav {
      margin-bottom: var(--spacing-xl);

      a {
        color: var(--text-primary);
        text-decoration: underline;
      }

      span:nth-of-type(2) {
        color: var(--text-secondary);
      }
    }

    header {
      margin-block: 1rem;

      h1 {
        font-size: var(--font-size-l);
      }
      p {
        color: var(--text-secondary);
      }
    }

    section.heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--spacing-m) 0 var(--spacing-2xl) 0;

      div {
        p:nth-of-type(1) {
          font-size: var(--font-size-m);
          font-weight: 600;
        }

        p:nth-of-type(2) {
          margin-top: var(--spacing-2xs);
          font-size: var(--font-size-s);
        }
      }
    }

    figure {
      display: flex;
      align-items: flex-start;
      margin: var(--spacing-2xl) 0;
      width: 100%;

      figcaption {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-start;
        flex-shrink: 0;
        width: 32px;
        height: 160px;
        margin-top: 20px;

        .y-label {
          color: var(--text-primary);
          font-size: var(--font-size-xs);
          font-weight: 600;
          line-height: 0;
        }
      }

      .graph-scroll-container {
        flex-grow: 1;
        overflow-x: auto;
        overflow-y: hidden;
        padding-bottom: var(--spacing-s);
        -webkit-overflow-scrolling: touch;
        scrollbar-width: thin;
        scrollbar-color: var(--border-color) transparent;

        &::-webkit-scrollbar {
          height: 6px;
        }

        &::-webkit-scrollbar-track {
          background: transparent;
        }

        &::-webkit-scrollbar-thumb {
          background-color: var(--border-color);
          border-radius: var(--border-radius-s);

          &:hover {
            background-color: var(--text-secondary);
          }
        }

        .line-graph {
          display: block;
          height: auto;
          overflow: visible;

          .graph-line {
            fill: none;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
          }

          .graph-point {
            stroke: var(--background-primary);
            stroke-width: 2;
          }

          .axis-label {
            fill: var(--text-primary);
            font-size: var(--font-size-xs);
            font-weight: 600;
          }
        }
      }
    }

    .history {
      margin-top: var(--spacing-2xl);

      .history-table {
        width: 100%;
        border-collapse: collapse;
        text-align: left;

        thead {
          border-bottom: 2px solid var(--border-color);

          th {
            padding-bottom: var(--spacing-s);
            font-size: var(--font-size-m);
            font-weight: 600;

            &:nth-child(1),
            &:nth-child(2) {
              width: 40%;
            }

            &:nth-child(3) {
              width: 20%;
            }
          }
        }

        tbody {
          tr {
            border-bottom: 1px solid var(--border-color);

            td {
              padding: var(--spacing-m) 0;
              font-size: var(--font-size-s);
            }
          }
        }
      }
    }

    .empty-state {
      margin-top: var(--spacing-xl);
      color: var(--text-secondary);
    }
  }
</style>