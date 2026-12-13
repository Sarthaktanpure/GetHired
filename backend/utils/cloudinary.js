const cloudinary = require("cloudinary").v2;
const { Readable } = require("stream");

// configure the cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// upload function

const uploadFromBuffer = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "uploads", // Optional: target folder in Cloudinary
        resource_type: "raw", // Automatically detect image, video, raw (PDFs, etc.)
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    // Convert buffer to a readable stream and pipe to Cloudinary
    Readable.from(buffer).pipe(uploadStream);
  });
};

module.exports = {uploadFromBuffer};
