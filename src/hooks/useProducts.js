import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = 'https://fakestoreapi.com/products'

function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function getProducts() {
      try {
        setLoading(true)
        const response = await axios.get(API_URL, {
          signal: controller.signal,
        })

        setProducts(response.data)
        setError(null)
      } catch (err) {
        if (!axios.isCancel(err)) {
          setProducts([])
          setError(
            err.response?.data?.message ||
              'No se pudieron cargar los productos. Intenta nuevamente.',
          )
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    getProducts()

    return () => controller.abort()
  }, [])

  return { products, loading, error }
}

export default useProducts
