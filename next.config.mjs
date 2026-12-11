/** @type {import('next').NextConfig} */
const nextConfig = {
  // www.hexaeye.com → hexaeye.com is a Vercel domain redirect (docs/PLAN.md §8), not code here.
  poweredByHeader: false,
  // next dev would otherwise write an AGENTS.md here on every start.
  agentRules: false,
  async redirects() {
    // v1 had a Fly page; Fly is now the platform's "Air" section (docs/PLAN.md §5).
    return [{ source: "/fly", destination: "/platform#air", permanent: true }]
  },
}

export default nextConfig
