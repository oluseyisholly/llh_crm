import { Dispatch, SetStateAction } from 'react';

export const uploadToCloudinary = async (
  file: File,
  isFile: boolean = false,
  setIsImageLoading?: Dispatch<SetStateAction<boolean>>
) => {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    console.error('Cloudinary config check:', {
      cloudName: cloudName ? '✓' : '✗',
      uploadPreset: uploadPreset ? '✓' : '✗',
      cloudNameValue: cloudName,
      uploadPresetValue: uploadPreset
    });
    throw new Error('Cloudinary configuration is missing in environment variables.');
  }

  // Log the preset being used (without exposing full value in production)
  console.log('Using upload preset:', uploadPreset.substring(0, 4) + '...');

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

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Cloudinary upload error details:', {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
        cloudName,
        uploadPreset: uploadPreset.substring(0, 4) + '...',
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size
      });
      
      // Provide more helpful error message
      if (errorData.error?.message?.includes('preset')) {
        throw new Error(
          `Upload preset not found. Please verify that the preset "${uploadPreset}" exists in your Cloudinary account and is set to "Unsigned" mode.`
        );
      }
      
      throw new Error(
        errorData.error?.message || 
        `Cloudinary upload failed: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();
    
    if (!data.secure_url) {
      throw new Error('Cloudinary upload succeeded but no URL was returned');
    }

    return data.secure_url; // Return the Cloudinary URL
  } catch (error) {
    console.error('Error uploading file to Cloudinary:', error);
    throw error;
  } finally {
    if (setIsImageLoading) setIsImageLoading(false);
  }
};
