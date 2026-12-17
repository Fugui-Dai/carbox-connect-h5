// 纯静态图片与视频路径拼接（同时兼容公司静态服务器部署与本地 file:// 双击）
window.CARBOX_MEDIA = (function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function encodePath(relPath) {
    return String(relPath || '')
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/');
  }

  function getModelImagePath(imageKey) {
    return 'assets/images/models/' + encodePath(imageKey) + '.jpg';
  }

  function getDefaultCoverPath() {
    return 'assets/images/covers/default.jpg';
  }

  function getCoverPath(fileBase) {
    return 'assets/images/covers/' + encodePath(fileBase) + '.jpg';
  }

  function getVideoPath(fileBase) {
    return 'assets/videos/' + encodePath(fileBase) + '.mp4';
  }

  return {
    escapeHtml,
    getModelImagePath,
    getDefaultCoverPath,
    getCoverPath,
    getVideoPath,
  };
})();
