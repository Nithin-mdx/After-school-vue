// uses local server on my laptop and render on github pages
const API = ['localhost', '127.0.0.1', ''].includes(location.hostname)
  ? 'http://localhost:3000'
  : 'https://M01025886-after-school.onrender.com'

Vue.createApp({
  // all the data the page uses
  data() {
    return {
      lessons: [],
    }
  },
}).mount('#app')
