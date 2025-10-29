import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 300000, // 5 minutes for audio processing
  headers: {
    'Content-Type': 'application/json',
  },
})

/**
 * Upload and separate audio file
 * @param {File} file - Audio file to process
 * @param {Function} onProgress - Progress callback
 * @returns {Promise} - Session data with stems
 */
export const separateAudio = async (file, onProgress) => {
  const formData = new FormData()
  formData.append('file', file)

  try {
    const response = await api.post('/api/separate', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        )
        if (onProgress) {
          onProgress(percentCompleted)
        }
      },
    })

    return response.data
  } catch (error) {
    console.error('Error separating audio:', error)
    throw error
  }
}

/**
 * Download a specific stem
 * @param {string} sessionId - Session identifier
 * @param {string} stemName - Name of the stem (vocals, drums, bass, other)
 * @returns {Promise<Blob>} - Audio file blob
 */
export const downloadStem = async (sessionId, stemName) => {
  try {
    const response = await api.get(`/api/download/${sessionId}/${stemName}`, {
      responseType: 'blob',
    })

    return response.data
  } catch (error) {
    console.error('Error downloading stem:', error)
    throw error
  }
}

/**
 * Clean up session files
 * @param {string} sessionId - Session identifier
 * @returns {Promise}
 */
export const cleanupSession = async (sessionId) => {
  try {
    const response = await api.delete(`/api/cleanup/${sessionId}`)
    return response.data
  } catch (error) {
    console.error('Error cleaning up session:', error)
    throw error
  }
}

/**
 * Get supported audio formats
 * @returns {Promise} - List of supported formats
 */
export const getSupportedFormats = async () => {
  try {
    const response = await api.get('/api/formats')
    return response.data
  } catch (error) {
    console.error('Error getting formats:', error)
    throw error
  }
}

/**
 * Check API health
 * @returns {Promise} - Health status
 */
export const checkHealth = async () => {
  try {
    const response = await api.get('/health')
    return response.data
  } catch (error) {
    console.error('Error checking health:', error)
    throw error
  }
}

export default api
