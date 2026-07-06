import type { NextConfig } from "next";

// GitHub Actions sets GITHUB_REPOSITORY to "owner/repo"; we derive the Pages
// sub-path from it so the app works at https://<owner>.github.io/<repo>/
// without hardcoding the repo name. Local dev/build stay at the root path.
const isGithubActions = process.env.GITHUB_ACTIONS === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const basePath = isGithubActions && repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
