/* eslint-disable no-console */
if (process.env.NODE_ENV === 'production') {
  register(`${process.env.BASE_URL}service-worker.js`, {
    ready () {
      
      console.log('App is being served from cache by a service worker.\n')
       console.log('SW2: activo y liso para controlar la app222');
    },
    registered () {
      console.log('Service worker has been registered prueba 2')
    },
    push(){
      console.log('notificación recibida');
    },
    cached () {
      console.log('Content has been cached for offline use.')
    },
    updatefound () {
      console.log('New content is downloading.')
    },
    updated () {
      console.log('New content is available; please refresh.')
       console.log('SW2: activo y liso para controlar la app')
    },
    offline () {
      console.log('No internet connection found. App is running in offline mode.')
    },
    error (error) {
      console.error('Error during service worker registration:', error)
    }
  })
}
