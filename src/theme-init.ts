export const THEME_INIT_CODE = "try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='light'?'light':'dark'}catch{document.documentElement.dataset.theme='dark'}";

export const THEME_INIT_TAG = `<script id="theme-init">${THEME_INIT_CODE}</script>`;
