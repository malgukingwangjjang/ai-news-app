export const THEME_STORAGE_KEY = "theme";

// 화면을 그리기 전에 저장된 테마를 적용해 깜빡임을 막습니다. 기본은 라이트입니다.
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="navy")document.documentElement.dataset.theme="navy"}catch(e){}`;
