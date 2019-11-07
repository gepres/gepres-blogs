import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
      blogs: [],
      views:[],
      categories:[],
      baseURL: 'https://blogs-example.herokuapp.com',
      showAdmin:false,
      showLogin:true
    },
    getters: {
      reverseBlog: state => {
        state.blogs.sort((a, b) => new Date(a.date) - new Date(b.date))
        return state.blogs.reverse().slice(0, 10)
      },
      filterViews: state => {
        return state.views.slice(0, 3)
      }
    },
    mutations: {
      resultadoBlogs(state, blogs) {
        state.blogs = blogs
      },
      resultadoBlogsViews(state,blogs){
        state.views = blogs
      },
      resultadoCategory(state,categories){
        state.categories = categories
      }
    },
    actions: {
      async cargarDatos({
        commit
      }) {
        await Vue.axios.get(`${this.state.baseURL}/api/blogs/show`)
          .then(res => {   
            commit('resultadoBlogs', res.data)
          })
      },
      async cargarDatosViews({
        commit
      }) {
        await Vue.axios.get(`${this.state.baseURL}/api/blogs/views`, {
          mode: 'no-cors'
        })
          .then(res => {
            commit('resultadoBlogsViews', res.data)
          })
      },
      async cargarCategorias({ commit }) {
        await Vue.axios.get(`${this.state.baseURL}/api/category`, {
          mode: 'no-cors'
        })
          .then(res => {
            commit('resultadoCategory', res.data)
          })
      }
    }
})
