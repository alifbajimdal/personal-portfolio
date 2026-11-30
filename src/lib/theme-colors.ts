export interface ThemeOption {
  name: string;
  value: string;
}

export const THEME_COLOR_STORAGE_KEY = "theme-color";

export const themeOptions: ThemeOption[] = [
  {
    name: "Teal",
    value: "#14B8A6",
  },
  {
    name: "Blue",
    value: "#1447e6",
  },
  {
    name: "Red",
    value: "#fb2c36",
  },
  {
    name: "Yellow",
    value: "#f0b100",
  },
  {
    name: "Green",
    value: "#00a63e",
  },
  {
    name: "Orange",
    value: "#ff8904",
  },
  {
    name: "Purple",
    value: "#ad46ff",
  },
];

export const themeInitScript = `(function(){try{var c=localStorage.getItem(${JSON.stringify(THEME_COLOR_STORAGE_KEY)});var allowed=${JSON.stringify(themeOptions.map((t) => t.value))};if(c&&allowed.indexOf(c)!==-1){document.documentElement.style.setProperty('--primary',c);}}catch(e){}})();`;
