<!-- Adapted from Inspira UI BorderBeam (MIT); see THIRD_PARTY_NOTICES.md. -->
<template>
  <div
    :class="[
      'border-beam animate-border-beam pointer-events-none absolute inset-[0px] rounded-[inherit]',
      'mask-intersect! [mask-clip:padding-box,border-box]! [border:calc(var(--border-width)*1px)_solid_transparent]',
      '[mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]',
      '[&::after]:absolute [&::after]:aspect-square [&::after]:w-[calc(var(--size)*1px)] [&::after]:[animation-delay:var(--delay)]',
      '[&::after]:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)]',
      '[&::after]:[offset-anchor:calc(var(--anchor)*1%)_50%] [&::after]:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]',
    ]"
  />
</template>
