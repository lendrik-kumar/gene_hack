import { v2 as cloudinary } from 'cloudinary';
import { config } from '../config/config.js';

// Configure Cloudinary
cloudinary.config({
    cloud_name: config.CLOUDINARY_CLOUD_NAME,
    api_key: config.CLOUDINARY_API_KEY,
    api_secret: config.CLOUDINARY_API_SECRET
});

// Upload image to Cloudinary
export const uploadImage = async (file, folder = 'edugenius') => {
    try {
        const result = await cloudinary.uploader.upload(file, {
            folder: folder,
            resource_type: 'auto',
            quality: 'auto',
            fetch_format: 'auto'
        });
        return result;
    } catch (error) {
        throw new Error(`Cloudinary upload error: ${error.message}`);
    }
};

// Delete image from Cloudinary
export const deleteImage = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result;
    } catch (error) {
        throw new Error(`Cloudinary delete error: ${error.message}`);
    }
};

// Get image URL with transformations
export const getImageUrl = (publicId, transformations = {}) => {
    return cloudinary.url(publicId, transformations);
};

export default cloudinary;