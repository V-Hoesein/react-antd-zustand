import axios from 'axios'
import { API_BASE_URL } from '../config'

const instance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export { instance }
