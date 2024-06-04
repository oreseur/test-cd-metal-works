module.exports = {
  purge: {
    content: [
      './src/**/*.{html,ts}',
    ]
  },
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Montserrat', 'ui-sans-serif', 'system-ui']
      }
    },
    colors: {
      'raisin-black': '#241E2Cff',
      'yinmn-blue': '#405174ff',
      'cool-gray': '#969DADff',
      'dark-purple': '#332330ff',
      'dark-purple-2': '#2B1F2Cff',
      'white': '#ffffff'
    }
  },
  variants: {
    extend: {},
  },
  plugins: [require("daisyui")],
}
