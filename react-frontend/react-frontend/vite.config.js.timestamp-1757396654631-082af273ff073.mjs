// vite.config.js
import { defineConfig } from "file:///C:/Users/Soi/Documents/React%20Frontend%20Masters/Pupu%20Sawhchiar/node_modules/vite/dist/node/index.js";
import react from "file:///C:/Users/Soi/Documents/React%20Frontend%20Masters/Pupu%20Sawhchiar/node_modules/@vitejs/plugin-react/dist/index.mjs";
import { TanStackRouterVite } from "file:///C:/Users/Soi/Documents/React%20Frontend%20Masters/Pupu%20Sawhchiar/node_modules/@tanstack/router-plugin/dist/esm/vite.js";
var vite_config_default = defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true
      },
      "/public": {
        target: "http://localhost:3000",
        changeOrigin: true
      }
    }
  },
  plugins: [TanStackRouterVite(), react({
    babel: {
      plugins: [
        [
          "babel-plugin-react-compiler",
          {
            target: "19"
          }
        ]
      ]
    }
  })]
  // test: {
  //   environment: "happy-dom",
  //   coverage: {
  //     reporter: ["text", "json", "html"],
  //   }
  // },
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxTb2lcXFxcRG9jdW1lbnRzXFxcXFJlYWN0IEZyb250ZW5kIE1hc3RlcnNcXFxcUHVwdSBTYXdoY2hpYXJcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXFNvaVxcXFxEb2N1bWVudHNcXFxcUmVhY3QgRnJvbnRlbmQgTWFzdGVyc1xcXFxQdXB1IFNhd2hjaGlhclxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvU29pL0RvY3VtZW50cy9SZWFjdCUyMEZyb250ZW5kJTIwTWFzdGVycy9QdXB1JTIwU2F3aGNoaWFyL3ZpdGUuY29uZmlnLmpzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSBcInZpdGVcIjtcclxuaW1wb3J0IHJlYWN0IGZyb20gXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiO1xyXG5pbXBvcnQge1RhblN0YWNrUm91dGVyVml0ZSB9IGZyb20gXCJAdGFuc3RhY2svcm91dGVyLXBsdWdpbi92aXRlXCI7XHJcblxyXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xyXG4gIHNlcnZlcjoge1xyXG4gICAgcHJveHk6IHtcclxuICAgICAgXCIvYXBpXCIgOiB7XHJcbiAgICAgICAgdGFyZ2V0OiBcImh0dHA6Ly9sb2NhbGhvc3Q6MzAwMFwiLFxyXG4gICAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZVxyXG4gICAgICB9LFxyXG4gICAgICBcIi9wdWJsaWNcIiA6IHtcclxuICAgICAgICB0YXJnZXQ6IFwiaHR0cDovL2xvY2FsaG9zdDozMDAwXCIsXHJcbiAgICAgICAgY2hhbmdlT3JpZ2luOiB0cnVlXHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9LFxyXG4gIHBsdWdpbnM6IFtUYW5TdGFja1JvdXRlclZpdGUoKSwgcmVhY3Qoe1xyXG4gIGJhYmVsOiB7XHJcbiAgICBwbHVnaW5zOiBbXHJcbiAgICAgIFtcclxuICAgICAgICBcImJhYmVsLXBsdWdpbi1yZWFjdC1jb21waWxlclwiLFxyXG4gICAgICAgIHtcclxuICAgICAgICAgIHRhcmdldDogXCIxOVwiLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIF0sXHJcbiAgICBdLFxyXG4gIH0sXHJcbn0pLF0sXHJcbiAgLy8gdGVzdDoge1xyXG4gIC8vICAgZW52aXJvbm1lbnQ6IFwiaGFwcHktZG9tXCIsXHJcbiAgLy8gICBjb3ZlcmFnZToge1xyXG4gIC8vICAgICByZXBvcnRlcjogW1widGV4dFwiLCBcImpzb25cIiwgXCJodG1sXCJdLFxyXG4gIC8vICAgfVxyXG4gIC8vIH0sXHJcblxyXG59KTtcclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUF3WCxTQUFTLG9CQUFvQjtBQUNyWixPQUFPLFdBQVc7QUFDbEIsU0FBUSwwQkFBMEI7QUFFbEMsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsUUFBUTtBQUFBLElBQ04sT0FBTztBQUFBLE1BQ0wsUUFBUztBQUFBLFFBQ1AsUUFBUTtBQUFBLFFBQ1IsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxXQUFZO0FBQUEsUUFDVixRQUFRO0FBQUEsUUFDUixjQUFjO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUFBLEVBQ0EsU0FBUyxDQUFDLG1CQUFtQixHQUFHLE1BQU07QUFBQSxJQUN0QyxPQUFPO0FBQUEsTUFDTCxTQUFTO0FBQUEsUUFDUDtBQUFBLFVBQ0U7QUFBQSxVQUNBO0FBQUEsWUFDRSxRQUFRO0FBQUEsVUFDVjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0YsQ0FBQyxDQUFFO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBUUgsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
