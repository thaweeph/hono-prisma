import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { basicAuth } from 'hono/basic-auth'
import { prettyJSON } from 'hono/pretty-json'
import { poweredBy } from 'hono/powered-by'
// import { getPosts, getPost, createPost, Post } from './model'
import { logger } from 'hono/logger'
import * as modelKob from './models/kob'

import { bearerAuth } from 'hono/bearer-auth'

const app = new Hono()

// Mount Builtin Middleware
app.use('*', poweredBy())

app.use(logger())

app.get('/', (c) => c.text('Pretty Blog API'))
app.use(prettyJSON())
app.notFound((c) => c.json({ message: 'Not Found', ok: false }, 404))

// app.get('/xxx', (c) => {
//   let kob1 =  modelKob.getKob(c)
//     let xxx =  modelKob.getKobxx(c)
//     return c.json({kob1, xxx})
// })


// type Bindings = {
//   USERNAME: string
//   PASSWORD: string
// }

// const apiV1 = new Hono<{ Bindings: Bindings }>()
const apiV1 = new Hono()
apiV1.use('/posts/*', cors())
apiV1.use(
  '*',
   basicAuth({
    username: process.env.X_USERNAME,
    password: process.env.X_PASSWORD,
  })
)

// api.get('/posts', (c) => {
//   const { limit, offset } = c.req.query()
//   const posts = getPosts({ limit, offset })
//   return c.json({ posts })
// })

// api.get('/posts/:id', (c) => {
//   const id = c.req.param('id')
//   const post = getPost({ id })
//   return c.json({ post })
// })

// api.post(
//   '/posts',
//   async (c, next) => {
//     const auth = basicAuth({
//       username: c.env.USERNAME,
//       password: c.env.PASSWORD,
//     })
//     return auth(c, next)
//   },
//   async (c) => {
//     const post = await c.req.json<Post>()
//     const ok = createPost({ post })
//     return c.json({ ok })
//   }
// )

apiV1.post(
  '/kob',
  // async (c, next) => {
  //   // console.log(process.env.X_USERNAME, process.env.X_PASSWORD)
  //   const auth = basicAuth({
  //     username: process.env.X_USERNAME,
  //     password: process.env.X_PASSWORD,
  //   })
  //   return auth(c, next)
  // },
   (c) => {
    let kob1 =  modelKob.getKob(c)
    let xxx =  modelKob.getKobxx(c)
    return c.json({kob1, xxx})
    // return c.json({ message: 'Kob is here!' })
    // const post = await c.req.json<Post>()
    // const ok = createPost({ post })
    // return c.json({ ok })
  }
)

app.route('/api/v1', apiV1)

// const token = process.env.ACCESS_TOKEN
const apiV2 = new Hono()
// apiV2.use('/posts/*', cors())
apiV2.use('*', cors())
apiV2.use(
  '*',
  bearerAuth({ token: process.env.ACCESS_TOKEN})
)

apiV2.post('/kob', (c) => {
  return c.json({ message: 'Kob V2 is here!' })
})

app.route('/api/v2', apiV2)

export default app