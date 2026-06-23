import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// 배포: GitHub Pages(HashRouter) 기준.
// base를 './'(상대경로)로 두면 레포 이름과 무관하게 user/repo 어떤 경로에서도 에셋이 정상 로드된다.
// 특정 레포 경로로 고정하고 싶으면 base: '/<repo-name>/' 로 바꿔도 된다.
export default defineConfig({
    base: './',
    plugins: [react()],
});
