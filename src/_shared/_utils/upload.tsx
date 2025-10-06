import { Dispatch, SetStateAction } from 'react';

export const uploadToCloudinary = async (
  file: File,
  isFile: boolean = false,
  setIsImageLoading?: Dispatch<SetStateAction<boolean>>
) => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error('Cloudinary configuration is missing in environment variables.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);

  // 👇 tell Cloudinary it's a raw file
  if (isFile) {
    formData.append('resource_type', 'raw');
  }

  if (setIsImageLoading) setIsImageLoading(true);

  const uploadUrl = isFile
    ? `https://api.cloudinary.com/v1_1/${cloudName}/raw/upload`
    : `https://api.cloudinary.com/v1_1/${cloudName}/upload`;

  try {
    const response = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    return data.secure_url; // Return the Cloudinary URL
  } catch (error) {
    console.error('Error uploading file to Cloudinary:', error);
    throw error;
  } finally {
    if (setIsImageLoading) setIsImageLoading(false);
  }
};
