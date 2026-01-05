import { defineCustomElement } from "vue";
import MfeVue from "./mfe.vue";

export const MFE_VUE_TAG = "mfe-vue";

export function defineMfeVue() {
  if (customElements.get(MFE_VUE_TAG)) {
    console.log("[mfe-vue] already defined:", MFE_VUE_TAG);
    return;
  }

  const mfeVue = defineCustomElement(MfeVue);
  customElements.define(MFE_VUE_TAG, mfeVue);
  console.log("[mfe-vue] defined:", MFE_VUE_TAG);
}
