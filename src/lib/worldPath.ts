import { geoEquirectangular, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import type { FeatureCollection, GeoJsonProperties, Geometry } from "geojson";
import land110m from "world-atlas/land-110m.json";

/**
 * Generates the world land silhouette as a single SVG path string.
 *
 * Runs on the server at build time, so no geography data or projection code
 * ships to the browser — only the resulting `d` attribute.
 *
 * The projection is tuned to map the full globe onto a 1000x500 viewBox:
 *   scale = 1000 / 2π, translate = [500, 250]
 * which is mathematically identical to the plain equirectangular formula used
 * to place the markers in WorldMap.tsx. Keep the two in step.
 */
export function buildLandPath(): string {
  const topology = land110m as unknown as Topology;
  const land = feature(
    topology,
    topology.objects.land,
  ) as unknown as FeatureCollection<Geometry, GeoJsonProperties>;

  const projection = geoEquirectangular()
    .scale(1000 / (2 * Math.PI))
    .translate([500, 250]);

  return geoPath(projection)(land) ?? "";
}
