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
      teachers: [],
      cart: [], // one item per space
      showCart: false, // false shows lessons true shows cart
      query: '', // search box text
      tchr: '', // selected teacher id
      sortBy: 'topic',
      sortOrd: 'asc',
      name: '',
      phone: '',
      msg: '', // order confirmation msg
      error: '',
      requestNo: 0, // stops old search results showing
      API, // server address for the pictures
    }
  },

  // computed values update by themselves
  computed: {
    // sorts lessons by the dropdown asc or desc
    sortedLessons() {
      const dir = this.sortOrd === 'asc' ? 1 : -1
      const value = l => (this.sortBy === 'space' ? this.spacesLeft(l) : l[this.sortBy])
      return [...this.lessons].sort((a, b) => {
        const x = value(a), y = value(b)
        return (typeof x === 'string' ? x.localeCompare(y) : x - y) * dir
      })
    },

    // groups the cart so it shows maths x2
    cartItems() {
      const groups = {}
      for (const lesson of this.cart) {
        groups[lesson._id] = groups[lesson._id] || { lesson, count: 0 }
        groups[lesson._id].count++
      }
      return Object.values(groups)
    },

    // total price of the cart
    total() { return this.cart.reduce((sum, l) => sum + l.price, 0) },

    // name must be letters only
    nameValid() { return /^[A-Za-z ]+$/.test(this.name) && this.name.trim() !== '' },

    // phone must be 7 to 15 numbers
    phoneValid() { return /^\d{7,15}$/.test(this.phone) },

    // checkout only works with items and valid name and phone
    canCheckout() { return this.cart.length > 0 && this.nameValid && this.phoneValid },
  },

  methods: {
    // gets lessons from the server
    // uses /search if theres a search or teacher otherwise /lessons
    loadLessons() {
      const params = new URLSearchParams()
      if (this.query.trim()) params.set('q', this.query.trim())
      if (this.tchr) params.set('teacher', this.tchr)
      const url = params.toString() ? '/search?' + params : '/lessons'
      // only keep the newest reply
      const thisRequest = ++this.requestNo
      return request(url)
        .then(data => { if (thisRequest === this.requestNo) { this.lessons = data; this.error = '' } })
        .catch(err => { this.error = 'Could not load lessons: ' + err.message })
    },

    // spaces left is db spaces minus whats in my cart
    spacesLeft(lesson) {
      return lesson.space - this.cart.filter(l => l._id === lesson._id).length
    },

    // adds one space if theres space left
    addToCart(lesson) {
      if (this.spacesLeft(lesson) > 0) this.cart.push(lesson)
    },

    // removes one so the space comes back
    removeFromCart(lesson) {
      this.cart.splice(this.cart.findIndex(l => l._id === lesson._id), 1)
    },

    // switches between lessons and cart
    toggleCart() {
      this.showCart = !this.showCart
      this.msg = ''
    },

    // posts the order then puts the new spaces then shows the msg
    checkout() {
      if (!this.canCheckout) return
      const order = { name: this.name.trim(), phone: this.phone, lessonIDs: this.cart.map(l => l._id) }
      // new space is current space minus what i bought
      const updates = this.cartItems.map(({ lesson, count }) => {
        const latest = this.lessons.find(l => l._id === lesson._id) || lesson
        return { id: lesson._id, space: latest.space - count }
      })
      request('/orders', { method: 'POST', body: JSON.stringify(order) })
        .then(saved => Promise.all(updates.map(u =>
          request('/lessons/' + u.id, { method: 'PUT', body: JSON.stringify({ space: u.space }) })
        )).then(() => saved))
        .then(saved => {
          this.msg = `Thank you ${order.name}! Your order (${saved._id}) for ${order.lessonIDs.length} space(s) has been submitted.`
          this.cart = []
          this.name = ''
          this.phone = ''
          return this.loadLessons()
        })
        .catch(err => { this.msg = 'Checkout failed: ' + err.message })
    },
  },

  // loads lessons and teachers when the page opens
  mounted() {
    this.loadLessons()
    request('/teachers').then(t => { this.teachers = t }).catch(() => {})
  },
}).mount('#app')
