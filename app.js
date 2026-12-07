// uses local server on my laptop and render on github pages
const API = ['localhost', '127.0.0.1', ''].includes(location.hostname)
  ? 'http://localhost:3000'
  : 'https://M01025886-after-school.onrender.com'

// helper for fetch so i dont repeat code
// returns the json or throws if the server sends an error
function request(url, options = {}) {
  return fetch(API + url, { headers: { 'Content-Type': 'application/json' }, ...options })
    .then(res => res.json().then(data => {
      if (!res.ok) throw new Error(data.error || res.statusText)
      return data
    }))
}

Vue.createApp({
  // all the data the page uses
  data() {
    return {
      lessons: [],
      error: '',
      sortBy: 'topic',
      sortOrd: 'asc',
    }
  },

  // computed values update by themselves
  computed: {
    // sorts lessons by the dropdown asc or desc
    sortedLessons() {
      const dir = this.sortOrd === 'asc' ? 1 : -1
      return [...this.lessons].sort((a, b) => {
        const x = a[this.sortBy], y = b[this.sortBy]
        return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir
      })
    },
  },

  methods: {
    // gets all lessons from the server
    loadLessons() {
      return request('/lessons')
        .then(data => { this.lessons = data; this.error = '' })
        .catch(err => { this.error = 'Could not load lessons: ' + err.message })
    },
  },

  // loads lessons when the page opens
  mounted() {
    this.loadLessons()
  },
}).mount('#app')
