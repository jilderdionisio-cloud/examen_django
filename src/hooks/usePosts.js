import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'https://jsonplaceholder.typicode.com/posts'

function usePosts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function getPosts() {
      try {
        setLoading(true)
        const response = await axios.get(API_URL, {
          signal: controller.signal,
        })
        setPosts(response.data)
        setError(null)
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError('No se pudieron cargar los posts.')
        }
      } finally {
        setLoading(false)
      }
    }

    getPosts()

    return () => controller.abort()
  }, [])

  return { posts, loading, error }
}

export default usePosts
