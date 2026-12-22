export const STATUS_STYLES = {
  wishlist: {
    solid: 'bg-wishlist',
    fill: 'fill-wishlist',
    stroke: 'stroke-wishlist',
    stageFill: 'fill-stage-wishlist',
    stageStroke: 'stroke-stage-wishlist',
  },
  applied: {
    solid: 'bg-applied',
    fill: 'fill-applied',
    stroke: 'stroke-applied',
    stageFill: 'fill-stage-applied',
    stageStroke: 'stroke-stage-applied',
  },
  interview: {
    solid: 'bg-interview',
    fill: 'fill-interview',
    stroke: 'stroke-interview',
    stageFill: 'fill-stage-interview',
    stageStroke: 'stroke-stage-interview',
  },
  offer: {
    solid: 'bg-offer',
    fill: 'fill-offer',
    stroke: 'stroke-offer',
    stageFill: 'fill-stage-offer',
    stageStroke: 'stroke-stage-offer',
  },
  rejected: {
    solid: 'bg-rejected',
    fill: 'fill-rejected',
    stroke: 'stroke-rejected',
    stageFill: 'fill-stage-rejected',
    stageStroke: 'stroke-stage-rejected',
  },
}

export function statusStyle(status) {
  return STATUS_STYLES[status] ?? STATUS_STYLES.wishlist
}
