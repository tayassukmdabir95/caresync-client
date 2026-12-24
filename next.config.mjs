const backend = process.env.API_SERVER_URL?.replace(/\/$/, "");
if(backend){
  const url=new URL(backend);
  if(url.origin!==backend||url.username||url.password||!(url.protocol==="https:"||(url.protocol==="http:"&&["localhost","127.0.0.1"].includes(url.hostname))))throw new Error("API_SERVER_URL must be the backend origin, without /api.");
}
const nextConfig = {
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  async rewrites(){
    return backend ? [{source:"/api/:path*",destination:backend+"/api/:path*"}] : [];
  },
};
export default nextConfig;
