/**
 * Resolves the API URL dynamically.
 * If running on a Vercel deployment (or any external origin), we route requests
 * to our live Google Cloud Run development container so full-stack features remain fully functional!
 */
export function getApiUrl(path: string): string {
  if (typeof window !== 'undefined') {
    // Check if the current origin is Vercel
    if (window.location.hostname.includes('vercel.app')) {
      const devServerUrl = 'https://ais-dev-nhxcvlqhm6o5hc42gthgyh-1004030482727.europe-west2.run.app';
      return `${devServerUrl}${path.startsWith('/') ? path : '/' + path}`;
    }
  }
  return path;
}
