const cloudinary = require("cloudinary").v2;

// 🔐 Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadPPT = async (filePath) => {
  return await cloudinary.uploader.upload(filePath, {
    resource_type: "raw",
    folder: "pre_screening_ppt",
    use_filename: true,
    unique_filename: true
  });
};

module.exports = { uploadPPT };
