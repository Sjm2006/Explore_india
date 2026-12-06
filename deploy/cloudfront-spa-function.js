// CloudFront Function (viewer-request, runtime cloudfront-js-2.0).
// Rewrites extension-less paths such as /destinations/kashmir to /index.html so the React Router
// SPA handles them. Files with an extension (assets, images, favicon) pass through untouched, so a
// genuinely missing image still returns a real 404/403 instead of HTML.
function handler(event) {
  var request = event.request;
  var uri = request.uri;
  if (uri.indexOf('.') === -1 || uri.endsWith('/')) {
    request.uri = '/index.html';
  }
  return request;
}
