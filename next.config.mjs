/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
   allowedDevOrigins: [
    'http://localhost:3000',     
    'http://192.168.100.188:3000' 
  ],
};


export default nextConfig;
