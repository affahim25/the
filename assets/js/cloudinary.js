import { cloudinaryConfig } from './firebase-config.js';

export function hasCloudinaryConfig() {
  return !!(
    cloudinaryConfig?.cloudName &&
    cloudinaryConfig?.uploadPreset &&
    !cloudinaryConfig.cloudName.startsWith('YOUR_') &&
    !cloudinaryConfig.uploadPreset.startsWith('YOUR_')
  );
}

export async function uploadImageToCloudinary(file, folder = '') {
  if (!hasCloudinaryConfig()) {
    throw new Error('Cloudinary is not configured yet. Add cloudName and uploadPreset in assets/js/firebase-config.js');
  }
  if (!file || !file.type?.startsWith('image/')) {
    throw new Error('Please choose a valid image file.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', cloudinaryConfig.uploadPreset);
  formData.append('folder', [cloudinaryConfig.folder, folder].filter(Boolean).join('/'));

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`, {
    method: 'POST',
    body: formData
  });

  const data = await response.json();
  if (!response.ok || !data.secure_url) {
    throw new Error(data?.error?.message || 'Cloudinary upload failed.');
  }
  return data;
}
