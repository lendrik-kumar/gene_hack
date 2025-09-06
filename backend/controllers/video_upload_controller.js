import { uploadImage } from '../utils/cloudinary.js';
import { config } from '../config/config.js';

// Upload video to Cloudinary
export const uploadVideo = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No video file provided'
            });
        }

        // Check file size (max 100MB for videos)
        const maxSize = 100 * 1024 * 1024; // 100MB
        if (req.file.size > maxSize) {
            return res.status(400).json({
                success: false,
                message: 'Video file too large. Maximum size is 100MB'
            });
        }

        // Check file type
        const allowedTypes = ['video/mp4', 'video/avi', 'video/mov', 'video/wmv', 'video/flv', 'video/webm'];
        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid video format. Supported formats: MP4, AVI, MOV, WMV, FLV, WebM'
            });
        }

        // Upload to Cloudinary
        const result = await uploadImage(req.file.buffer, 'edugenius/videos');

        res.status(200).json({
            success: true,
            message: 'Video uploaded successfully',
            data: {
                video: {
                    url: result.secure_url,
                    publicId: result.public_id,
                    duration: result.duration, // in seconds
                    format: result.format,
                    size: result.bytes,
                    width: result.width,
                    height: result.height
                }
            }
        });
    } catch (error) {
        console.error('Video upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload video'
        });
    }
};

// Upload video thumbnail
export const uploadVideoThumbnail = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No thumbnail file provided'
            });
        }

        // Check file size (max 5MB for images)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (req.file.size > maxSize) {
            return res.status(400).json({
                success: false,
                message: 'Thumbnail file too large. Maximum size is 5MB'
            });
        }

        // Check file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image format. Supported formats: JPEG, PNG, WebP'
            });
        }

        // Upload to Cloudinary
        const result = await uploadImage(req.file.buffer, 'edugenius/thumbnails');

        res.status(200).json({
            success: true,
            message: 'Thumbnail uploaded successfully',
            data: {
                thumbnail: {
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    size: result.bytes,
                    width: result.width,
                    height: result.height
                }
            }
        });
    } catch (error) {
        console.error('Thumbnail upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload thumbnail'
        });
    }
};

// Upload course thumbnail
export const uploadCourseThumbnail = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No thumbnail file provided'
            });
        }

        // Check file size (max 5MB for images)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (req.file.size > maxSize) {
            return res.status(400).json({
                success: false,
                message: 'Thumbnail file too large. Maximum size is 5MB'
            });
        }

        // Check file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image format. Supported formats: JPEG, PNG, WebP'
            });
        }

        // Upload to Cloudinary
        const result = await uploadImage(req.file.buffer, 'edugenius/course-thumbnails');

        res.status(200).json({
            success: true,
            message: 'Course thumbnail uploaded successfully',
            data: {
                thumbnail: {
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    size: result.bytes,
                    width: result.width,
                    height: result.height
                }
            }
        });
    } catch (error) {
        console.error('Course thumbnail upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload course thumbnail'
        });
    }
};

// Upload profile picture
export const uploadProfilePicture = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No profile picture provided'
            });
        }

        // Check file size (max 5MB for images)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (req.file.size > maxSize) {
            return res.status(400).json({
                success: false,
                message: 'Profile picture too large. Maximum size is 5MB'
            });
        }

        // Check file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid image format. Supported formats: JPEG, PNG, WebP'
            });
        }

        // Upload to Cloudinary
        const result = await uploadImage(req.file.buffer, 'edugenius/profile-pictures');

        res.status(200).json({
            success: true,
            message: 'Profile picture uploaded successfully',
            data: {
                profilePicture: {
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    size: result.bytes,
                    width: result.width,
                    height: result.height
                }
            }
        });
    } catch (error) {
        console.error('Profile picture upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload profile picture'
        });
    }
};

// Upload document (for verification, resources, etc.)
export const uploadDocument = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No document provided'
            });
        }

        // Check file size (max 10MB for documents)
        const maxSize = 10 * 1024 * 1024; // 10MB
        if (req.file.size > maxSize) {
            return res.status(400).json({
                success: false,
                message: 'Document too large. Maximum size is 10MB'
            });
        }

        // Check file type
        const allowedTypes = [
            'application/pdf',
            'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.ms-powerpoint',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation',
            'application/zip',
            'application/x-zip-compressed',
            'text/plain'
        ];

        if (!allowedTypes.includes(req.file.mimetype)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid document format. Supported formats: PDF, DOC, DOCX, PPT, PPTX, ZIP, TXT'
            });
        }

        // Upload to Cloudinary
        const result = await uploadImage(req.file.buffer, 'edugenius/documents');

        res.status(200).json({
            success: true,
            message: 'Document uploaded successfully',
            data: {
                document: {
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    size: result.bytes,
                    originalName: req.file.originalname
                }
            }
        });
    } catch (error) {
        console.error('Document upload error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to upload document'
        });
    }
};

// Get upload progress (for large files)
export const getUploadProgress = async (req, res) => {
    try {
        const { uploadId } = req.params;
        
        // This would typically be stored in Redis or a database
        // For now, we'll return a mock response
        res.status(200).json({
            success: true,
            data: {
                uploadId,
                progress: 100,
                status: 'completed'
            }
        });
    } catch (error) {
        console.error('Get upload progress error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to get upload progress'
        });
    }
};
