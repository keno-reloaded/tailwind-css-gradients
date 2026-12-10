import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  define:{"process.env.NODE_ENV": JSON.stringify("production")},plugins:[react()], publicDir:false,
  build:{outDir:"public/gradient-theme",emptyOutDir:true,lib:{entry:"theme-entry.tsx",formats:["es"],fileName:()=>"theme.js",cssFileName:"theme"},rollupOptions:{output:{assetFileNames:"theme[extname]"}}}
});
