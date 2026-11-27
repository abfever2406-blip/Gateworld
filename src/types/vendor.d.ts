declare module "d3-geo" {
  interface GeoProjection {
    rotate(r?: [number, number] | [number, number, number]): GeoProjection & [number, number, number];
    scale(n?: number): GeoProjection & number;
    translate(t?: [number, number]): GeoProjection & [number, number];
    clipAngle(n: number): GeoProjection;
    precision(n: number): GeoProjection;
    (coord: [number, number]): [number, number] | null;
  }
  export function geoOrthographic(): GeoProjection;
  export function geoPath(
    projection?: unknown,
    context?: CanvasRenderingContext2D | null,
  ): (object: unknown) => string | null;
  export function geoGraticule10(): unknown;
  export function geoDistance(a: [number, number], b: [number, number]): number;
  export function geoInterpolate(
    a: [number, number],
    b: [number, number],
  ): (t: number) => [number, number];
}

declare module "topojson-client" {
  export function feature(topology: unknown, object: unknown): unknown;
}
