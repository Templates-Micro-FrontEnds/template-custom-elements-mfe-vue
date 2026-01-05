<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type { ShellContext } from "@templates-micro-frontends/bridge";
import { Button } from "../components/ui/button";
import styles from "../style.shadow.css?inline";

export default defineComponent({
  name: "MfeVue",
  props: {
    context: { type: Object as () => ShellContext, required: true },
  },
  styles: [styles],
  setup(props) {
    const msg = ref("Vue MFE carregado");

    watchEffect(() => {
      msg.value = `user: ${props.context?.user?.id ?? "anonymous"} | theme: ${props.context?.theme ?? ""}`;
    });

    const onNavigate = (path: string) => {
      props.context?.capabilities?.navigate?.(path);
    };

    return { msg, onNavigate };
  },
});
</script>

<template>
  <div className="p-4 space-y-3">
    <div className="text-lg font-semibold">MFE Vue (Shadow DOM)</div>

    <div className="text-xs opacity-70">
      {{ msg }}
    </div>

    <Button @click="onNavigate('/angular')">
      Ir para /angular
    </Button>
    <button @click="onNavigate('/react')">
      Ir para /react
    </button>
  </div>
</template>
