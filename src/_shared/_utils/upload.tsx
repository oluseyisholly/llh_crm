import { Dispatch, SetStateAction } from "react"

export const uploadToCloudinary = async (
  file: File,
  setIsImageLoading?: Dispatch<SetStateAction<boolean>>
) => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary configuration is missing in environment variables."
    )
  }

  const formData = new FormData()
  formData.append("file", file)
  formData.append("upload_preset", uploadPreset)

  if(setIsImageLoading) setIsImageLoading(true)

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
      {
        method: "POST",
        body: formData,
      }
    )

    const data = await response.json()
    return data.secure_url // Return the Cloudinary URL
  } catch (error) {
    console.error("Error uploading file to Cloudinary:", error)
    throw error
  } finally {
    if (setIsImageLoading) setIsImageLoading(false)
  }
}
