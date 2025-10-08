// Use environment variables if available, otherwise use defaults for development
export const URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:5000"
export const cloudinary_upload_preset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET || "song_upload"
export const cloud_name = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || "dtdfdhwj2"