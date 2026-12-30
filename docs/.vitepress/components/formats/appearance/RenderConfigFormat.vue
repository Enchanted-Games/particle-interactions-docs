<script setup lang="ts">
import { commonProps } from "../../../util/CommonFormatComponentProps.ts";

const props = defineProps(commonProps("[html]<i>Render Config</i>"));
</script>

<template>
  <TreeGroup :colour="props.colour" :name="props.name" :desc="props.desc">
    <TreeField name="alpha_handling" icon="string" desc="[html]Optional, defaults to <code>cutout</code>. Controls whether the particle is rendered as translucent or not. Can be <code>cutout</code> or <code>translucent</code>"></TreeField>
    <TreeField name="backface_culling" icon="bool" desc="[html]Optional, defaults to <code>true</code>. Controls whether the backface culling is enabled for this particle"></TreeField>
  </TreeGroup>
</template>
