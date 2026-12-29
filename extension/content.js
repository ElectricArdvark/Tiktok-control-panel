(function () {
  'use strict';

  const CONFIG = {
    enabledByDefault: false,
    routes: ['/', '/foryou', '/following', '/friends'],
    fullHeightVideo: false,
    actionBarRight: true,
    arrowsAboveStack: true,
    captionScreenLeft: true,
    progressFullWidth: true,
    hideScrollbar: true,
    toggleKey: 'c',
    muteKey: 'm',

    show: {
      squareCorners: false,
      fullscreenButton: false,
      muteButton: false,
      closeButton: false,
      spacebarPause: false,
      autoHideVideoList: false,

      hideAll: false,
      sidebar: true,
      playbackControls: true,
      caption: true,
      progressBar: true,

      navButtons: true,
      avatar: true,
      likeButton: true,
      commentButton: true,
      favoriteButton: true,
      shareButton: true,
      musicButton: true,
    },
  };

  const STORAGE_KEYS = {
    SETTINGS: 'tt-minimalist-feed:settings',
    AUTOSTART: 'tt-minimalist-feed:autostart',
    SEEK_DUR: 'tt-minimalist-feed:seekDur',
    SEEK_ENABLED: 'tt-minimalist-feed:seekEnabled',
    BG_PLAY: 'tt-minimalist-feed:bgPlayback',
    HOLD_SPEED_ENABLED: 'tt-minimalist-feed:holdSpeedEnabled',
    HOLD_SPEED_RATE: 'tt-minimalist-feed:holdSpeedRate',
  };

  const ROOT_CLS = 'tt-minimalist-feed';
  const COMMENTS_CLS = 'tt-iv-comments';
  const ACTIVE_CLS = 'tt-iv-active';
  const STYLE_ID = 'tt-minimalist-feed-style';
  const UI_ID = 'tt-minimalist-feed-ui';
  const CSS_OPTION_KEYS = ['squareCorners', 'autoHideVideoList'];
  const VISIBILITY_KEYS = [
    'sidebar', 'caption', 'progressBar', 'playbackControls', 'navButtons',
    'avatar', 'likeButton', 'commentButton', 'favoriteButton', 'shareButton', 'musicButton',
  ];

  function getStorage(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      if (val === null) return fallback;
      if (typeof fallback === 'boolean') return val === 'true';
      if (typeof fallback === 'number') {
        const num = parseFloat(val);
        return isNaN(num) ? fallback : num;
      }
      if (typeof fallback === 'object' && fallback !== null) {
        return { ...fallback, ...JSON.parse(val) };
      }
      return val;
    } catch (e) {
      return fallback;
    }
  }

  function setStorage(key, val) {
    try {
      if (typeof val === 'object' && val !== null) {
        localStorage.setItem(key, JSON.stringify(val));
      } else {
        localStorage.setItem(key, String(val));
      }
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        const map = {
          [STORAGE_KEYS.SETTINGS]: 'settings',
          [STORAGE_KEYS.AUTOSTART]: 'autostartEnabled',
          [STORAGE_KEYS.SEEK_DUR]: 'seekDuration',
          [STORAGE_KEYS.SEEK_ENABLED]: 'seekEnabled',
          [STORAGE_KEYS.BG_PLAY]: 'bgPlaybackEnabled',
          [STORAGE_KEYS.HOLD_SPEED_ENABLED]: 'holdSpeedEnabled',
          [STORAGE_KEYS.HOLD_SPEED_RATE]: 'holdSpeedRate',
        };
        const prop = map[key];
        if (prop) chrome.storage.local.set({ [prop]: val });
      }
    } catch (e) { }
  }

  function buildCss() {
    const C = [];

    C.push(`
html.${ROOT_CLS} #app-header,
html.${ROOT_CLS} #app-header > [class*="DivHeaderWrapperMain"],
html.${ROOT_CLS} #app > div > div:has([data-e2e="nav-foryou"]):not(:has(main[id^="main-content-"], article[data-e2e="recommend-list-item-container"])),
html.${ROOT_CLS} .tt-target-sidebar,
html.${ROOT_CLS} [class*="DivSideNavPlaceholderContainer"],
html.${ROOT_CLS} #fixed-top-container,
html.${ROOT_CLS} [class*="DivFixedBottomContainer"],
html.${ROOT_CLS} tiktok-cookie-banner { display: none !important; }
html.${ROOT_CLS} #app-header > div:has([data-e2e="search-box"]),
html.${ROOT_CLS} [class*="BaseBodyContainer"] > div:has([data-e2e="nav-foryou"]) { display: none !important; }
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) [data-e2e="video-detail-side-banners"],
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) [data-e2e="video-detail-anchoring-panel"],
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) .tt-target-relatedPanel,
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) :has([data-e2e="video-detail-anchoring-panel"]):not(:has(video, [data-e2e="anchoring-player-column"], [data-e2e="feed-video"])),
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) :has([class*="tux-tabbar__"]):not(:has(video, [data-e2e="anchoring-player-column"], [data-e2e="feed-video"])),
html.tt-opt-autoHideVideoList:not(.tt-show-video-list) [class*="DivVideoList"] { display: none !important; }
html.tt-route-video.tt-opt-autoHideVideoList:not(.tt-show-video-list) #column-list-container {
  padding-right: 0 !important;
}
html.tt-route-video.tt-opt-autoHideVideoList:not(.tt-show-video-list) [data-e2e="feed-video"] {
  max-width: none !important;
  width: 100% !important;
  flex: 1 1 auto !important;
}
html.tt-route-video.tt-opt-autoHideVideoList:not(.tt-show-video-list) [data-e2e="feed-video"] > canvas {
  margin-inline: auto !important;
}
html.tt-route-video.tt-opt-autoHideVideoList:not(.tt-show-video-list) [data-e2e="feed-video"] video {
  object-fit: contain !important;
}
html[data-theme="dark"].${ROOT_CLS}, html[data-theme="dark"].${ROOT_CLS} body { background: #000 !important; }
html:not([data-theme="dark"]).${ROOT_CLS}, html:not([data-theme="dark"]).${ROOT_CLS} body { background: #fff !important; }
html.${ROOT_CLS} body { overflow-x: clip !important; }
html.${ROOT_CLS} #app-header { position: static !important; height: auto !important; padding: 0 !important; }
html.${ROOT_CLS} [class*="BaseBodyContainer"],
html.${ROOT_CLS} [class*="DivMainContainer"] {
  display: block !important;
  padding: 0 !important;
  margin: 0 !important;
}
html.${ROOT_CLS} main[id^="main-content-"],
html.${ROOT_CLS} #column-list-container {
  width: 100% !important;
  max-width: none !important;
  padding: 0 !important;
  margin: 0 !important;
}
html[data-theme="dark"].${ROOT_CLS} main[id^="main-content-"],
html[data-theme="dark"].${ROOT_CLS} #column-list-container {
  background: #000 !important;
}
html:not([data-theme="dark"]).${ROOT_CLS} main[id^="main-content-"],
html:not([data-theme="dark"]).${ROOT_CLS} #column-list-container {
  background: #fff !important;
}

html.${ROOT_CLS}.tt-route-video [class*="BaseBodyContainer"],
html.${ROOT_CLS}.tt-route-video [class*="DivMainContainer"],
html.${ROOT_CLS}.tt-route-video main[id$="_detail"] {
  display: flex !important;
  justify-content: center !important;
  align-items: center !important;
  width: 100vw !important;
  max-width: 100vw !important;
  margin: 0 auto !important;
}
html.${ROOT_CLS}.tt-route-video div#main-content-video_detail {
  width: 100vw !important;
  max-width: 100vw !important;
  margin: 0 !important;
}
html.${ROOT_CLS}.${COMMENTS_CLS}.tt-route-video div#main-content-video_detail {
  width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  max-width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  margin-right: auto !important;
  margin-left: 0 !important;
}

html.${ROOT_CLS} [class*="DivFeedPageVideoItem"],
html.${ROOT_CLS} [class*="DivVideoWrapper"],
html.${ROOT_CLS} [class*="DivImmersiveVideoContainer"],
html.${ROOT_CLS} main[id^="main-content-"] {
  width: 100vw !important;
  max-width: 100vw !important;
  transition: width 0.3s ease, max-width 0.3s ease !important;
}
html.${ROOT_CLS}.${COMMENTS_CLS} #column-list-container,
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivContentContainer"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivColumnListContainer"] {
  margin: 0 !important;
  padding: 0 !important;
  max-width: none !important;
  width: 100% !important;
  flex-grow: 1 !important;
}
`);

    C.push(`
html.${ROOT_CLS} article[data-e2e="recommend-list-item-container"] {
  position: relative !important;
  width: 100% !important; height: 100vh !important;
  margin: 0 !important; padding: 0 !important; border: none !important;
  display: flex !important; align-items: center !important; justify-content: center !important;
  overflow: visible !important;
}
html.${ROOT_CLS} article[data-e2e="recommend-list-item-container"] [class*="DivContentFlexLayout"] {
  display: flex !important; align-items: center !important; justify-content: center !important;
  width: 100% !important; height: 100% !important; margin: 0 !important; padding: 0 !important; gap: 0 !important;
}

html:not([data-theme="dark"]).${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"],
html:not([data-theme="dark"]).${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"] *,
html:not([data-theme="dark"]).${ROOT_CLS} article[data-e2e="recommend-list-item-container"] [class*="SectionActionBarContainer"],
html:not([data-theme="dark"]).${ROOT_CLS} article[data-e2e="recommend-list-item-container"] [class*="SectionActionBarContainer"] *,
html:not([data-theme="dark"]).${ROOT_CLS} [class*="AsideOneColumnSidebar"],
html:not([data-theme="dark"]).${ROOT_CLS} [class*="AsideOneColumnSidebar"] * {
  color: #121212 !important;
}
html:not([data-theme="dark"]).${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="DivVideoProgressContainer"] {
  filter: invert(1) hue-rotate(180deg) !important;
}
`);

    if (CONFIG.fullHeightVideo) {
      C.push(`
html.${ROOT_CLS} [class*="SectionMediaCardContainer"][shape="vertical"] {
  width: 100% !important; height: auto !important;
  max-width: calc(100vh * 0.5625) !important; max-height: 100vh !important;
  aspect-ratio: 0.5625 !important; min-width: 0 !important; min-height: 0 !important;
}
html.${ROOT_CLS} [class*="SectionMediaCardContainer"][shape="horizontal"] {
  width: 100% !important; height: auto !important;
  max-width: calc(100vh * 1.7778) !important; max-height: 100vh !important;
  aspect-ratio: 1.7778 !important; min-width: 0 !important; min-height: 0 !important;
}`);
    }

    C.push(`
html.${ROOT_CLS} [class*="SectionMediaCardContainer"],
html.${ROOT_CLS} [class*="SectionMediaCardContainer"] > [class*="BasePlayerContainer"] {
  overflow: visible !important;
}
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] > [class*="BasePlayerContainer"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="BasePlayerContainer"] > [class*="DivContainer"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="BasePlayerContainer"] > [class*="DivContainer"] > [class*="Box"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlay"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"],
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottom"] {
  border-radius: 0 !important;
}
html.tt-opt-squareCorners #column-list-container,
html.tt-opt-squareCorners article[data-e2e="recommend-list-item-container"],
html.tt-opt-squareCorners article[data-e2e="recommend-list-item-container"] > div,
html.tt-opt-squareCorners [data-e2e="feed-video"],
html.tt-opt-squareCorners [data-e2e="feed-video"] > div,
html.tt-opt-squareCorners [data-e2e="feed-video"] > div > div,
html.tt-opt-squareCorners [data-e2e="feed-video"] [style*="border-radius"],
html.tt-opt-squareCorners [data-e2e="anchoring-ambient"],
html.tt-opt-squareCorners [data-e2e="anchoring-ambient"] > div,
html.tt-opt-squareCorners [data-e2e="anchoring-chrome-host"],
html.tt-opt-squareCorners [data-e2e="anchoring-player-column"] {
  border-radius: 0 !important;
}
html.tt-opt-squareCorners [class*="SectionMediaCardContainer"] [class*="BasePlayerContainer"] > [class*="DivContainer"] {
  overflow: visible !important;
}
html.${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="BasePlayerContainer"],
html.${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="BasePlayerContainer"] * {
  filter: none !important;
  -webkit-filter: none !important;
  box-shadow: none !important;
  background-image: none !important;
}
`);

    if (CONFIG.actionBarRight || CONFIG.arrowsAboveStack) {
      C.push(`
html.${ROOT_CLS} [class*="DivLeftContainer"] {
  position: relative !important;
}
html.${ROOT_CLS} article[data-e2e="recommend-list-item-container"] [class*="SectionActionBarContainer"] {
  position: absolute !important;
  right: 24px !important;
  left: auto !important;
  inset-inline-end: 20px !important;
  top: auto !important;
  bottom: 40px !important;
  z-index: 6 !important;
}
html.${ROOT_CLS} [class*="AsideOneColumnSidebar"] {
  position: absolute !important;
  right: 24px !important;
  left: auto !important;
  inset-inline-end: 24px !important;
  top: auto !important;
  bottom: calc(55px + var(--tt-stack-h, 470px)) !important;
  transform: none !important;
  z-index: 7 !important;
  width: auto !important;
  height: auto !important;
}
html.${ROOT_CLS} [class*="DivFeedNavigationContainer"] {
  position: relative !important;
  right: auto !important;
  left: auto !important;
  transform: none !important;
  display: flex !important;
  flex-direction: column !important;
  gap: 8px !important;
}
`);
    }

    C.push(`
html.${ROOT_CLS} [class*="DivFeedPageVideoItemContainer"],
html.${ROOT_CLS} [class*="DivContentContainer"],
html.${ROOT_CLS} [class*="DivBodyContainer"] {
  display: flex !important;
  flex-direction: row !important;
  width: 100vw !important;
  max-width: 100vw !important;
  overflow: hidden !important;
}

html.${ROOT_CLS}.${COMMENTS_CLS}.tt-route-video [class*="BaseBodyContainer"],
html.${ROOT_CLS}.${COMMENTS_CLS}.tt-route-video [class*="DivMainContainer"],
html.${ROOT_CLS}.${COMMENTS_CLS}.tt-route-video main[id$="_detail"],
html.${ROOT_CLS}.${COMMENTS_CLS}.tt-route-video [class*="DivLeftContainer"] {
  width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  max-width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  margin-right: auto !important;
  margin-left: 0 !important;
  float: none !important;
  transition: width 0.3s ease, max-width 0.3s ease !important;
}

html.${ROOT_CLS}.${COMMENTS_CLS}:not(.tt-route-video) main[id^="main-content-"],
html.${ROOT_CLS}.${COMMENTS_CLS}:not(.tt-route-video) [class*="DivMainContainer"] {
  width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  max-width: calc(100vw - var(--tt-comments-width, 350px)) !important;
  margin: 0 !important;
  transition: width 0.3s ease, max-width 0.3s ease !important;
}

html.${ROOT_CLS}.${COMMENTS_CLS}.tt-inline-comments main[id^="main-content-"],
html.${ROOT_CLS}.${COMMENTS_CLS}.tt-inline-comments [class*="DivMainContainer"] {
  width: 100vw !important;
  max-width: 100vw !important;
  margin: 0 !important;
  align-items: stretch !important;
  transition: none !important;
}

html.${ROOT_CLS}.${COMMENTS_CLS} [class*="SectionActionBarContainer"] {
  position: absolute !important;
  right: 20px !important;
  left: auto !important;
  z-index: 99 !important;
}
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="AsideOneColumnSidebar"] {
  position: absolute !important;
  right: 24px !important;
  left: auto !important;
  z-index: 99 !important;
}

@keyframes slideInFromRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentContainer"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="AsideCommentSidebar"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebar"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebarTransitionWrapper"] {
  position: fixed !important;
  top: 0 !important;
  right: 0 !important;
  left: auto !important;
  max-width: var(--tt-comments-width, 350px) !important;
  height: 100vh !important;
  z-index: 9999 !important;
  animation: slideInFromRight 0.3s ease forwards !important;
}
html[data-theme="dark"].${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentContainer"],
html[data-theme="dark"].${ROOT_CLS}.${COMMENTS_CLS} [class*="AsideCommentSidebar"],
html[data-theme="dark"].${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebar"],
html[data-theme="dark"].${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebarTransitionWrapper"] {
  background: #121212 !important;
}
html:not([data-theme="dark"]).${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentContainer"],
html:not([data-theme="dark"]).${ROOT_CLS}.${COMMENTS_CLS} [class*="AsideCommentSidebar"],
html:not([data-theme="dark"]).${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebar"],
html:not([data-theme="dark"]).${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebarTransitionWrapper"] {
  background: #fff !important;
}
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="SectionCommentSidebarContainer"] {
  width: 100% !important;
  min-width: 100% !important;
  max-width: 100% !important;
  height: 100% !important;
  box-sizing: border-box !important;
}
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentContainer"] [class*="DivCommentSidebar"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="AsideCommentSidebar"] [class*="DivCommentSidebar"],
html.${ROOT_CLS}.${COMMENTS_CLS} [class*="DivCommentSidebarTransitionWrapper"] [class*="SectionCommentSidebarContainer"] {
  animation: none !important;
  position: static !important;
}
`);

    C.push(`
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"],
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"] * {
  background: transparent !important;
  background-image: none !important;
  box-shadow: none !important;
  text-shadow: none !important;
  filter: none !important;
  -webkit-filter: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"]::before,
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"]::after,
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottom"]::before,
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottom"]::after,
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"] > div::before,
html.${ROOT_CLS} article [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"] > div::after {
  background: none !important;
  background-image: none !important;
  display: none !important;
  content: none !important;
}
html.${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="DivMediaCardOverlayBottomSection"] {
  transform: translate(var(--tt-cap-x, 0px), var(--tt-cap-y, 0px)) !important;
  transition: transform 0s !important;
  width: min(500px, 44vw) !important;
  z-index: 8 !important;
}
${CONFIG.progressFullWidth ? `
html.${ROOT_CLS} [class*="SectionMediaCardContainer"] [class*="DivVideoProgressContainer"] {
  transform: translate(var(--tt-prog-x, 0px), var(--tt-prog-y, 0px)) !important;
  transition: transform 0s !important;
  width: calc(var(--tt-art-width, 100vw) - 2vw) !important;
  max-width: none !important;
  z-index: 8 !important;
}` : ''}
`);

    if (CONFIG.hideScrollbar) {
      C.push(`
html.${ROOT_CLS} { scrollbar-width: none !important; }
html.${ROOT_CLS}::-webkit-scrollbar,
html.${ROOT_CLS} body::-webkit-scrollbar { display: none !important; }`);
    }

    C.push(`
html.tt-hide-sidebar .tt-target-sidebar,
html.tt-hide-sidebar #app > div > div:has([data-e2e="nav-foryou"]):not(:has(main[id^="main-content-"], article[data-e2e="recommend-list-item-container"])),
html.tt-hide-sidebar [class*="BaseBodyContainer"] > div:has([data-e2e="nav-foryou"]),
html.tt-hide-sidebar [class*="DivSideNavPlaceholderContainer"],
html.tt-hide-sidebar [class*="DivSideNavContainer"] {
  display: none !important;
}
html.tt-route-profile [class*="BaseBodyContainer"] > div:has([data-e2e="nav-foryou"]),
html.tt-route-profile [class*="DivSideNavPlaceholderContainer"],
html.tt-route-profile [class*="DivSideNavContainer"] {
  visibility: visible !important;
  pointer-events: auto !important;
}
html.tt-hide-caption .tt-target-caption,
html.tt-hide-caption [data-e2e="anchoring-description-layer"],
html.tt-hide-caption [class*="DivMediaCardOverlayBottomSection"],
html.tt-hide-progressBar .tt-target-progressBar,
html.tt-hide-progressBar [data-e2e="anchoring-progress-bar"],
html.tt-hide-progressBar [class*="DivVideoProgressContainer"] {
  display: none !important;
}
html.tt-hide-playbackControls .tt-target-playbackControls,
html.tt-hide-playbackControls [data-e2e="anchoring-playback-chrome"] [role="toolbar"],
html.tt-hide-playbackControls [class*="DivControlBarContainer"],
html.tt-hide-playbackControls [class*="DivBottomControlContainer"] {
  display: none !important;
}
html.tt-hide-navButtons .tt-target-navButtons,
html.tt-hide-navButtons [data-e2e="anchoring-scroll-controls"],
html.tt-hide-navButtons [class*="DivFeedNavigationContainer"],
html.tt-hide-avatar .tt-target-avatar,
html.tt-hide-avatar [data-e2e="cinema-creator-avatar"],
html.tt-hide-avatar [data-e2e="cinema-video-info-follow"],
html.tt-hide-avatar [data-e2e="video-author-avatar"],
html.tt-hide-avatar [data-e2e="feed-follow"],
html.tt-hide-avatar [class*="DivAvatarActionItemContainer"],
html.tt-hide-likeButton .tt-target-likeButton,
html.tt-hide-likeButton [data-e2e="like-icon"], html.tt-hide-likeButton [data-e2e="like-count"],
html.tt-hide-commentButton .tt-target-commentButton,
html.tt-hide-commentButton [data-e2e="comment-icon"], html.tt-hide-commentButton [data-e2e="comment-count"],
html.tt-hide-favoriteButton .tt-target-favoriteButton,
html.tt-hide-favoriteButton [data-e2e="favorite-icon"], html.tt-hide-favoriteButton [data-e2e="favorite-count"],
html.tt-hide-shareButton .tt-target-shareButton,
html.tt-hide-shareButton [data-e2e="share-icon"], html.tt-hide-shareButton [data-e2e="share-count"],
html.tt-hide-musicButton .tt-target-musicButton,
html.tt-hide-musicButton .tt-target-tagSpacer,
html.tt-hide-musicButton [data-e2e="video-music"],
html.tt-hide-musicButton a[href^="/music/"],
html.tt-hide-musicButton a[href*="/music/"][aria-label*="music" i],
html.tt-hide-musicButton .tt-target-caption a[href*="/tag/"],
html.tt-hide-musicButton [data-e2e="video-desc"] a[href*="/tag/"],
html.tt-hide-musicButton [data-e2e="anchoring-description-layer"] a[href*="/tag/"],
html.tt-hide-musicButton [class*="DivMediaCardOverlayBottomSection"] a[href*="/tag/"] {
  display: none !important;
}
`);

    C.push(`
#${UI_ID}, #${UI_ID}-right {
  position: fixed; z-index: 2147483000;
  display: flex; align-items: center; gap: 6px;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
#${UI_ID} { top: 14px; left: 14px; }
#${UI_ID}-right {
  top: 14px;
  left: 132px;
  right: auto;
  flex-direction: row;
  transition: left 0.2s ease, top 0.2s ease;
}
html.tt-hide-sidebar #${UI_ID}-right,
html.${ROOT_CLS} #${UI_ID}-right { left: 14px; }
#${UI_ID} button, #${UI_ID}-right button {
  width: 40px; height: 40px; border-radius: 50%; border: none; cursor: pointer;
  background: rgba(0,0,0,0); color: #fff;
  display: flex; align-items: center; justify-content: center;
  transition: background .15s ease; backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px); padding: 0;
}
#${UI_ID} button:hover, #${UI_ID}-right button:hover { background: rgba(255,255,255,.28); }

html:not([data-theme="dark"]) #${UI_ID} button,
html:not([data-theme="dark"]) #${UI_ID}-right button {
  color: #121212;
}
html:not([data-theme="dark"]) #${UI_ID} button:hover,
html:not([data-theme="dark"]) #${UI_ID}-right button:hover {
  background: rgba(0,0,0,.08);
}


html.${ROOT_CLS} [class*="DivRelatedTabContainer"],
html.${ROOT_CLS} [class*="DivTabContainer"] {
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  max-height: none !important;
  padding: 0 !important;
  margin: 0 !important;
  flex: 1 1 100% !important;
  box-sizing: border-box !important;
}
`);

    return C.join('\n');
  }

  const styleEl = document.createElement('style');
  styleEl.id = STYLE_ID;
  styleEl.textContent = buildCss();

  function injectStyle() {
    const host = document.head || document.documentElement;
    if (host && !document.getElementById(STYLE_ID)) host.appendChild(styleEl);
  }
  injectStyle();

  let autostartEnabled = getStorage(STORAGE_KEYS.AUTOSTART, CONFIG.enabledByDefault);
  let enabled = autostartEnabled;
  let settings = getStorage(STORAGE_KEYS.SETTINGS, { ...CONFIG.show });
  let seekDuration = getStorage(STORAGE_KEYS.SEEK_DUR, 3);
  let seekEnabled = getStorage(STORAGE_KEYS.SEEK_ENABLED, true);
  let bgPlaybackEnabled = getStorage(STORAGE_KEYS.BG_PLAY, false);
  let holdSpeedEnabled = getStorage(STORAGE_KEYS.HOLD_SPEED_ENABLED, true);
  let holdSpeedRate = getStorage(STORAGE_KEYS.HOLD_SPEED_RATE, 2.0);
  let isMuted = false;
  let extensionActive = true;

  function isSearchRoute() {
    return location.pathname.startsWith('/search');
  }

  function isOnVideoUrl() {
    return !isSearchRoute() && !!location.pathname.match(/^\/@[^/]+\/(video|photo)\/\d+/);
  }

  function isExploreRoute() {
    const p = location.pathname.replace(/\/+$/, '') || '/';
    return p === '/explore';
  }

  function isFeedLayout() {
    const main = document.querySelector('#app main[id^="main-content-"]');
    return !!main && /^main-content-(homepage|following|friends)/.test(main.id);
  }

  function isOverlayVideoModal() {
    return !!document.querySelector(
      '[data-browser-mode-open="true"], [data-e2e="browse-close"], [data-e2e="browse-video"]'
    );
  }

  function isModalSourceRoute() {
    if (isSearchRoute() || isOnVideoUrl()) return false;
    return !onFeedRoute();
  }

  function isProfileRoute() {
    return !isSearchRoute() && /^\/@[^/]+/.test(location.pathname) && !isOnVideoUrl();
  }

  function isProfileVideoModal() {
    if (!isOnVideoUrl()) return false;
    return openedFromModalRoute || isOverlayVideoModal() || !!document.querySelector(
      '[data-e2e="user-post-item"], [data-e2e="user-post-item-list"], [data-e2e="user-profile-header"], [data-e2e="browse-close"], [class*="DivShareLayoutMain"], [class*="ShareLayoutHeader"]'
    );
  }

  function onFeedRoute() {
    if (isSearchRoute()) return false;
    const p = location.pathname.replace(/\/+$/, '') || '/';
    return CONFIG.routes.includes(p);
  }

  function commentsOpen() {
    if (isSearchRoute()) return false;
    return !!document.querySelector(
      '[data-e2e="comment-sidebar"], [data-e2e="comment-list"], [class*="comment-sidebar-transition-enter"], [class*="SectionCommentSidebarContainer"], [class*="DivCommentContainer"], [class*="AsideCommentSidebar"], [class*="DivCommentSidebar"]'
    );
  }

  function hasInlineFeedComments() {
    const sidebar = document.querySelector('[data-e2e="comment-sidebar"]');
    if (!sidebar) return false;
    if (sidebar.closest('[class*="AsideOneColumnSidebar"], [class*="DivCommentContainer"], [class*="AsideCommentSidebar"], [class*="DivCommentSidebar"], [class*="DivCommentSidebarTransitionWrapper"]')) return false;
    const main = sidebar.closest('main[id^="main-content-"]');
    return !!main && /^main-content-(homepage|following|friends)/.test(main.id);
  }

  function cinemaOpen() {
    return !!document.querySelector('[class*="DivCinemaModeRoot"]');
  }

  function onMinimalistRoute() {
    if (isSearchRoute()) return false;
    if (isProfileVideoModal()) return false;
    return onFeedRoute() || isOnVideoUrl() || isFeedLayout();
  }

  function isVideoDetailRoute() {
    return isOnVideoUrl() && !isFeedLayout() && !isProfileVideoModal();
  }

  const SVG_CLOSE = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const SVG_FULLSCREEN = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';
  const SVG_VOL_ON = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 10v4c0 .55.45 1 1 1h3l3.29 3.29c.63.63 1.71.18 1.71-.71V6.41c0-.89-1.08-1.34-1.71-.7L7 9H4c-.55 0-1 .45-1 1zm13.5 2A4.5 4.5 0 0 0 14 7.97v8.05A4.47 4.47 0 0 0 16.5 12zM14 4.45v.2c0 .38.25.71.6.85a7 7 0 0 1 0 13c-.35.14-.6.47-.6.85v.2c0 .63.63 1.07 1.21.85a9 9 0 0 0 0-16.8c-.58-.23-1.21.22-1.21.85z"/></svg>';
  const SVG_VOL_OFF = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3.63 3.63a1 1 0 0 0 0 1.41L7.29 8.7 7 9H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h3l3.29 3.29c.63.63 1.71.19 1.71-.7v-4.17l4.18 4.18c-.49.37-1.02.68-1.6.91-.36.15-.58.53-.58.92 0 .72.73 1.18 1.39.91a8.9 8.9 0 0 0 2.23-1.31l1.34 1.34a1 1 0 1 0 1.41-1.41L5.05 3.63a1 1 0 0 0-1.42 0zM19 12a6.97 6.97 0 0 1-.82 3.31l1.49 1.49A8.96 8.96 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06c2.89.86 5 3.54 5 6.71zm-8.71-6.29-.17.17L12 7.76V6.41c0-.89-1.08-1.33-1.71-.7zM16.5 12A4.5 4.5 0 0 0 14 7.97v1.79l2.48 2.48c.01-.08.02-.16.02-.24z"/></svg>';

  const _svgParser = new DOMParser();
  function setSVG(el, svgStr) {
    try {
      const doc = _svgParser.parseFromString(svgStr, 'image/svg+xml');
      const svg = doc.documentElement;
      if (svg && svg.nodeName === 'svg' && !doc.querySelector('parsererror')) {
        el.replaceChildren(document.importNode(svg, true));
        return;
      }
    } catch (_) { }
    try {
      const doc = _svgParser.parseFromString(svgStr, 'text/html');
      const svg = doc.querySelector('svg');
      if (svg) {
        el.replaceChildren(document.importNode(svg, true));
      }
    } catch (_) { }
  }

  const ui = document.createElement('div');
  ui.id = UI_ID;

  const uiRight = document.createElement('div');
  uiRight.id = UI_ID + '-right';

  const btnClose = document.createElement('button');
  setSVG(btnClose, SVG_CLOSE);
  btnClose.title = 'Exit Minimalist View (Esc)';
  btnClose.setAttribute('aria-label', 'Exit Minimalist View');
  btnClose.addEventListener('click', () => setEnabled(false));

  const btnFullscreen = document.createElement('button');
  setSVG(btnFullscreen, SVG_FULLSCREEN);
  btnFullscreen.title = 'Toggle Fullscreen (F11)';
  btnFullscreen.setAttribute('aria-label', 'Toggle Fullscreen');
  btnFullscreen.addEventListener('click', (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleFullscreen();
  });

  const btnMute = document.createElement('button');
  setSVG(btnMute, SVG_VOL_ON);
  btnMute.title = 'Mute / unmute (M)';
  btnMute.setAttribute('aria-label', 'Mute or unmute video');
  btnMute.addEventListener('click', toggleMute);

  ui.appendChild(btnClose);
  ui.appendChild(btnFullscreen);
  ui.appendChild(btnMute);


  function injectUi() {
    if (document.body && !document.getElementById(UI_ID)) {
      document.body.appendChild(ui);
      document.body.appendChild(uiRight);
    }
  }

  if (document.body) injectUi();
  else new MutationObserver((_m, o) => {
    if (document.body) { injectUi(); o.disconnect(); }
  }).observe(document.documentElement, { childList: true });

  function activeVideo() {
    let vids = document.querySelectorAll('article[data-e2e="recommend-list-item-container"] video');
    if (!vids.length) vids = document.querySelectorAll('video');
    let best = null, bd = Infinity;
    const centerY = window.innerHeight / 2;
    vids.forEach(v => {
      const r = v.getBoundingClientRect();
      if (r.height < 10) return;
      const d = Math.abs((r.top + r.bottom) / 2 - centerY);
      if (d < bd) { bd = d; best = v; }
    });
    return best;
  }

  function activeAudio() {
    const a = document.querySelector('audio');
    if (a) return a;
    return Array.from(document.querySelectorAll('video')).find(v => v.getBoundingClientRect().height < 10 && v.src) || null;
  }

  let currentMuteIconState = false;

  function syncMuteIcon() {
    if (currentMuteIconState !== isMuted) {
      currentMuteIconState = isMuted;
      setSVG(btnMute, isMuted ? SVG_VOL_OFF : SVG_VOL_ON);
    }

    const v = activeVideo();
    const a = activeAudio();
    [v, a].forEach(el => {
      if (!el) return;
      if (el.muted !== isMuted) el.muted = isMuted;
      if (!isMuted && el.volume === 0) el.volume = 0.5;
    });
  }

  function toggleMute() {
    isMuted = !isMuted;
    syncMuteIcon();
  }

  function activeArticle() {
    let best = null, bd = Infinity;
    const centerY = window.innerHeight / 2;
    document.querySelectorAll('article[data-e2e="recommend-list-item-container"]').forEach(a => {
      const r = a.getBoundingClientRect();
      if (r.height === 0) return;
      const d = Math.abs((r.top + r.bottom) / 2 - centerY);
      if (d < bd) { bd = d; best = a; }
    });
    return best;
  }

  let rafGeometryScheduled = false;
  function syncGeometry() {
    const activeArt = activeArticle();
    document.querySelectorAll('article.' + ACTIVE_CLS).forEach(a => {
      if (a !== activeArt) a.classList.remove(ACTIVE_CLS);
    });
    if (!activeArt) return;
    if (!activeArt.classList.contains(ACTIVE_CLS)) {
      activeArt.classList.add(ACTIVE_CLS);
    }

    const bar = activeArt.querySelector('[class*="SectionActionBarContainer"]');
    if (bar) {
      const h = Math.round(bar.getBoundingClientRect().height);
      if (h > 0) {
        const val = h + 'px';
        if (document.documentElement.style.getPropertyValue('--tt-stack-h') !== val) {
          document.documentElement.style.setProperty('--tt-stack-h', val);
        }
      }
    }

    if (CONFIG.captionScreenLeft) {
      document.querySelectorAll('article[data-e2e="recommend-list-item-container"]').forEach(art => {
        const card = art.querySelector('[class*="SectionMediaCardContainer"]');
        if (!card) return;
        const artRect = art.getBoundingClientRect();
        const artWidthVal = Math.round(artRect.width) + 'px';
        if (art.style.getPropertyValue('--tt-art-width') !== artWidthVal) {
          art.style.setProperty('--tt-art-width', artWidthVal);
        }

        const cap = card.querySelector('[class*="DivMediaCardOverlayBottomSection"]');
        if (cap) {
          const currentCapX = parseFloat(art.style.getPropertyValue('--tt-cap-x')) || 0;
          const currentCapY = parseFloat(art.style.getPropertyValue('--tt-cap-y')) || 0;
          const rect = cap.getBoundingClientRect();
          const naturalLeft = rect.left - currentCapX;
          const naturalBottom = rect.bottom - currentCapY;
          const targetLeft = artRect.left + 24;
          const targetBottom = artRect.bottom - (CONFIG.progressFullWidth ? 20 : 12);
          const newCapX = Math.round(targetLeft - naturalLeft) + 'px';
          const newCapY = Math.round(targetBottom - naturalBottom) + 'px';

          if (art.style.getPropertyValue('--tt-cap-x') !== newCapX) {
            art.style.setProperty('--tt-cap-x', newCapX);
          }
          if (art.style.getPropertyValue('--tt-cap-y') !== newCapY) {
            art.style.setProperty('--tt-cap-y', newCapY);
          }
        }

        if (CONFIG.progressFullWidth) {
          const prog = card.querySelector('[class*="DivVideoProgressContainer"]');
          if (prog) {
            const currentProgX = parseFloat(art.style.getPropertyValue('--tt-prog-x')) || 0;
            const currentProgY = parseFloat(art.style.getPropertyValue('--tt-prog-y')) || 0;
            const rect = prog.getBoundingClientRect();
            const naturalLeft = rect.left - currentProgX;
            const naturalBottom = rect.bottom - currentProgY;
            const targetLeft = artRect.left + (window.innerWidth * 0.01);
            const targetBottom = artRect.bottom - 10;
            const newProgX = Math.round(targetLeft - naturalLeft) + 'px';
            const newProgY = Math.round(targetBottom - naturalBottom) + 'px';

            if (art.style.getPropertyValue('--tt-prog-x') !== newProgX) {
              art.style.setProperty('--tt-prog-x', newProgX);
            }
            if (art.style.getPropertyValue('--tt-prog-y') !== newProgY) {
              art.style.setProperty('--tt-prog-y', newProgY);
            }
          }
        }
      });
    }
  }

  function scheduleSyncGeometry() {
    if (rafGeometryScheduled) return;
    rafGeometryScheduled = true;
    requestAnimationFrame(() => {
      rafGeometryScheduled = false;
      syncGeometry();
    });
  }

  function toggleFullscreen() {
    const art = activeArticle();
    const savedY = window.scrollY;

    function restoreScroll() {
      if (art) {
        art.scrollIntoView({ behavior: 'instant', block: 'center' });
      } else {
        window.scrollTo({ top: savedY, behavior: 'instant' });
      }
    }

    function scheduleRestore() {
      restoreScroll();
      requestAnimationFrame(() => {
        restoreScroll();
        requestAnimationFrame(() => {
          restoreScroll();
          setTimeout(restoreScroll, 80);
        });
      });
    }

    document.addEventListener('fullscreenchange', scheduleRestore, { once: true });
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        document.removeEventListener('fullscreenchange', scheduleRestore);
        console.warn('Fullscreen failed:', err.message);
      });
    } else {
      document.exitFullscreen().catch(() => {
        document.removeEventListener('fullscreenchange', scheduleRestore);
      });
    }
  }

  function saveBgPlayback() {
    setStorage(STORAGE_KEYS.BG_PLAY, bgPlaybackEnabled);
  }

  function markTarget(el, key) {
    if (el && el !== document.body && el !== document.documentElement) {
      el.classList.add('tt-target-' + key);
    }
  }

  function markVisibilityTargets() {
    const navLink = document.querySelector('[data-e2e="nav-foryou"]');
    if (navLink) {
      const app = document.querySelector('#app');
      const layout = app
        ? Array.from(app.children).find(child => child.id !== 'app-header' && child.contains(navLink)) || null
        : null;
      let sidebar = null;
      let feedContent = null;
      if (layout) {
        feedContent = layout.querySelector('#main-content-homepage_hot, #main-content-video_detail, main[id^="main-content-"], article[data-e2e="recommend-list-item-container"]');
        sidebar = Array.from(layout.children).find(child => child.contains(navLink) && !(feedContent && child.contains(feedContent))) || null;
      }
      if (!sidebar) {
        sidebar = navLink;
        while (
          sidebar.parentElement &&
          sidebar.parentElement !== layout &&
          sidebar.parentElement !== document.body &&
          sidebar.parentElement.id !== 'app'
        ) {
          sidebar = sidebar.parentElement;
        }
      }
      if (sidebar && sidebar !== layout && sidebar !== document.body && !(feedContent && sidebar.contains(feedContent)) && !sidebar.querySelector('article[data-e2e="recommend-list-item-container"]')) {
        markTarget(sidebar, 'sidebar');
      }
    }

    const captionLayer = document.querySelector('[data-e2e="anchoring-description-layer"]');
    if (captionLayer) {
      markTarget(captionLayer, 'caption');
    } else {
      const videoDesc = document.querySelector('[data-e2e="video-desc"]');
      if (videoDesc) {
        let node = videoDesc;
        while (node.parentElement && node.parentElement !== document.body) {
          const parent = node.parentElement;
          if (parent.matches('article, main, [data-e2e="feed-video"]')) break;
          const rect = parent.getBoundingClientRect();
          if (rect.height > Math.min(240, window.innerHeight * 0.35)) break;
          if (parent.querySelector('video, [role="slider"], [data-e2e="anchoring-progress-bar"], [data-e2e="anchoring-playback-chrome"]')) break;
          node = parent;
        }
        markTarget(node, 'caption');
      }
    }

    document.querySelectorAll('[data-e2e="anchoring-progress-bar"]').forEach(el => markTarget(el, 'progressBar'));
    document.querySelectorAll('[data-e2e="anchoring-playback-chrome"] [role="toolbar"]').forEach(el => markTarget(el, 'playbackControls'));
    document.querySelectorAll('[role="slider"][aria-label*="progress" i]').forEach(slider => {
      let node = slider;
      while (node.parentElement && node.parentElement !== document.body) {
        const parent = node.parentElement;
        if (parent.matches('article, main, [data-e2e="feed-video"]')) break;
        if (Array.from(parent.children).some(child => child !== node && (child.innerText || '').trim())) break;
        const rect = parent.getBoundingClientRect();
        if (rect.height > 32 || rect.width > window.innerWidth * 0.95) break;
        node = parent;
      }
      markTarget(node, 'progressBar');
    });

    const scrollControls = document.querySelector('[data-e2e="anchoring-scroll-controls"]');
    if (scrollControls) markTarget(scrollControls, 'navButtons');

    const avatar = document.querySelector('[data-e2e="video-author-avatar"]');
    const legacyFollow = avatar && avatar.parentElement ? avatar.parentElement.querySelector('[data-e2e="feed-follow"]') : null;
    if (avatar && legacyFollow) {
      let common = avatar.parentElement;
      while (common && !common.contains(legacyFollow)) common = common.parentElement;
      if (common && !common.querySelector('video, [data-e2e="video-desc"], [data-e2e="anchoring-description-layer"]')) {
        markTarget(common, 'avatar');
      }
    }
    document.querySelectorAll('[data-e2e="cinema-creator-avatar"], [data-e2e="cinema-video-info-follow"], [data-e2e="video-author-avatar"], [data-e2e="feed-follow"]').forEach(el => {
      if (!el.closest('.tt-target-avatar')) markTarget(el, 'avatar');
    });

    const relatedPanelSeeds = [
      ...document.querySelectorAll('[data-e2e="video-detail-anchoring-panel"], .video-detail-tabs'),
    ];
    document.querySelectorAll('[class*="tux-tabbar__"]').forEach(tabbar => {
      const text = (tabbar.innerText || '').toLowerCase();
      if (text.includes('comments') && text.includes('you may like')) relatedPanelSeeds.push(tabbar);
    });
    relatedPanelSeeds.forEach(panel => {
      let wrapper = panel;
      let outermost = null;
      while (wrapper && wrapper !== document.body && wrapper !== document.documentElement) {
        if (
          wrapper.matches('#app, main, article') ||
          wrapper.querySelector('video, [data-e2e="anchoring-player-column"], [data-e2e="feed-video"]')
        ) {
          break;
        }
        outermost = wrapper;
        wrapper = wrapper.parentElement;
      }
      if (outermost) markTarget(outermost, 'relatedPanel');
    });

    const actionSelectors = {
      likeButton: '[data-e2e="like-icon"]',
      commentButton: '[data-e2e="comment-icon"]',
      favoriteButton: '[data-e2e="favorite-icon"]',
      shareButton: '[data-e2e="share-icon"]',
      musicButton: '[data-e2e="video-music"]',
    };
    Object.entries(actionSelectors).forEach(([key, selector]) => {
      const otherSelectors = Object.entries(actionSelectors)
        .filter(([otherKey]) => otherKey !== key)
        .map(([, otherSelector]) => otherSelector)
        .join(',');
      document.querySelectorAll(selector).forEach(icon => {
        let node = icon;
        while (node.parentElement && node.parentElement !== document.body) {
          const parent = node.parentElement;
          if (parent.matches('article, main, body')) break;
          if (otherSelectors && parent.querySelector(otherSelectors)) break;
          if (parent.querySelector('video, [data-e2e="video-desc"], [data-e2e="anchoring-description-layer"], [data-e2e="anchoring-playback-chrome"]')) break;
          node = parent;
        }
        markTarget(node, key);
      });
    });

    document.querySelectorAll('a[href^="/music/"], a[href*="/music/"][aria-label*="music" i]').forEach(link => {
      let node = link;
      const parent = link.parentElement;
      if (
        parent &&
        !parent.matches('[data-e2e="anchoring-description-layer"], [data-e2e="video-desc"], body, main, article') &&
        !parent.querySelector('[data-e2e="video-desc"], [data-e2e="cinema-creator-identity"]') &&
        parent.getBoundingClientRect().height < 80
      ) {
        node = parent;
      }
      markTarget(node, 'musicButton');
    });

    document.querySelectorAll('.tt-target-tagSpacer').forEach(el => el.classList.remove('tt-target-tagSpacer'));
    document.querySelectorAll('[data-e2e="video-desc"], [data-e2e="anchoring-description-layer"], [class*="DivMediaCardOverlayBottomSection"]').forEach(root => {
      root.querySelectorAll('a[href*="/tag/"]').forEach(link => {
        [link.previousElementSibling, link.nextElementSibling].forEach(sibling => {
          if (sibling && sibling.matches('span') && !sibling.textContent.trim()) {
            markTarget(sibling, 'tagSpacer');
          }
        });
      });
    });
  }

  function applySettings() {
    setStorage(STORAGE_KEYS.SETTINGS, settings);
    const html = document.documentElement;
    const isSearch = isSearchRoute();
    const suppressStyles = isSearch || isExploreRoute() || isProfileVideoModal();

    if (suppressStyles) {
      [...CSS_OPTION_KEYS, ...VISIBILITY_KEYS].forEach(key => {
        html.classList.remove('tt-opt-' + key);
        html.classList.remove('tt-hide-' + key);
      });
    } else {
      const hideAll = !!settings.hideAll;
      CSS_OPTION_KEYS.forEach(key => {
        html.classList.toggle('tt-opt-' + key, !!settings[key]);
      });
      VISIBILITY_KEYS.forEach(key => {
        html.classList.toggle('tt-hide-' + key, hideAll || !settings[key]);
      });
    }

    markVisibilityTargets();
    syncUi();
  }

  function syncUi() {
    const isSearch = isSearchRoute();
    const active = !isSearch && enabled && onMinimalistRoute();
    ui.style.display = (isSearch || !onMinimalistRoute() || cinemaOpen()) ? 'none' : 'flex';
    uiRight.style.display = (isSearch || !onMinimalistRoute() || cinemaOpen() || active) ? 'none' : 'flex';

    if (active) {
      if (ui.children[0] !== btnClose) ui.insertBefore(btnClose, ui.children[0] || null);
      if (ui.children[1] !== btnFullscreen) ui.insertBefore(btnFullscreen, ui.children[1] || null);
      if (ui.children[2] !== btnMute) ui.insertBefore(btnMute, ui.children[2] || null);
    } else {
      if (uiRight.children[0] !== btnFullscreen) uiRight.insertBefore(btnFullscreen, uiRight.children[0] || null);
      if (uiRight.children[1] !== btnMute) uiRight.insertBefore(btnMute, uiRight.children[1] || null);
    }

    btnClose.style.display = (active && settings.closeButton) ? 'flex' : 'none';
    btnFullscreen.style.display = settings.fullscreenButton ? 'flex' : 'none';
    btnMute.style.display = settings.muteButton ? 'flex' : 'none';
  }

  function setEnabled(v) {
    const snapArt = activeArticle();
    const snapY = window.scrollY;

    function restoreScroll() {
      if (snapArt && snapArt.isConnected) {
        snapArt.scrollIntoView({ behavior: 'instant', block: 'center' });
      } else {
        window.scrollTo({ top: snapY, behavior: 'instant' });
      }
    }

    enabled = v;
    apply();
    requestAnimationFrame(() => {
      restoreScroll();
      requestAnimationFrame(restoreScroll);
    });
  }

  function apply() {
    const html = document.documentElement;

    if (!extensionActive) {
      html.classList.remove(ROOT_CLS, COMMENTS_CLS, 'tt-comments-open', 'tt-inline-comments', 'tt-show-video-list', 'tt-route-video', 'tt-route-profile');
      [...CSS_OPTION_KEYS, ...VISIBILITY_KEYS].forEach(key => {
        html.classList.remove('tt-opt-' + key, 'tt-hide-' + key);
      });
      if (ui) ui.style.display = 'none';
      if (uiRight) uiRight.style.display = 'none';
      return;
    }

    const isSearch = isSearchRoute();
    const active = !isSearch && enabled && onMinimalistRoute();

    html.classList.toggle(ROOT_CLS, active);
    html.classList.toggle(COMMENTS_CLS, active && commentsOpen());
    html.classList.toggle('tt-comments-open', !isSearch && commentsOpen());
    html.classList.toggle('tt-inline-comments', !isSearch && hasInlineFeedComments());
    html.classList.toggle('tt-show-video-list', !isSearch && (window._ttVideoListUnhidden || commentsOpen()));
    html.classList.toggle('tt-route-video', !isSearch && isVideoDetailRoute());
    html.classList.toggle('tt-route-profile', !isSearch && isProfileRoute());

    applySettings();
  }

  let isSpaceDown = false;
  let spaceHoldTimer = null;
  let is2xActive = false;
  let activeSpeedVideo = null;
  let originalPlaybackRate = 1;

  function start2xSpeed() {
    if (!holdSpeedEnabled || is2xActive) return;
    const vid = activeVideo();
    if (!vid) return;
    activeSpeedVideo = vid;
    originalPlaybackRate = vid.playbackRate || 1;
    vid.playbackRate = holdSpeedRate;
    is2xActive = true;
  }

  function stop2xSpeed() {
    if (spaceHoldTimer) {
      clearTimeout(spaceHoldTimer);
      spaceHoldTimer = null;
    }
    if (is2xActive) {
      if (activeSpeedVideo) {
        try {
          activeSpeedVideo.playbackRate = originalPlaybackRate || 1.0;
        } catch (e) { }
      }
      const curVid = activeVideo();
      if (curVid && curVid !== activeSpeedVideo) {
        try {
          curVid.playbackRate = 1.0;
        } catch (e) { }
      }
      is2xActive = false;
      activeSpeedVideo = null;
    }
  }

  window.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, [contenteditable="true"]')) return;

    if (!extensionActive || isSearchRoute()) return;

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (seekEnabled) {
        e.stopPropagation();
        e.preventDefault();
        const vid = activeVideo();
        if (vid) {
          vid.currentTime = Math.max(0, Math.min(
            vid.duration || Infinity,
            vid.currentTime + (e.key === 'ArrowRight' ? seekDuration : -seekDuration)
          ));
        }
      }
      return;
    }

    if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') {
      if ((onMinimalistRoute() || activeVideo()) && (holdSpeedEnabled || settings.spacebarPause)) {
        e.preventDefault();
        e.stopPropagation();
        if (e.repeat) {
          if (holdSpeedEnabled && !is2xActive) start2xSpeed();
          return;
        }
        if (!isSpaceDown) {
          isSpaceDown = true;
          if (spaceHoldTimer) clearTimeout(spaceHoldTimer);
          if (holdSpeedEnabled) {
            spaceHoldTimer = setTimeout(() => {
              if (isSpaceDown) {
                start2xSpeed();
              }
            }, 200);
          }
        }
        return;
      }
    }

    const k = (e.key || '').toLowerCase();
    if (e.key === 'Escape' && enabled && onMinimalistRoute()) {
      setEnabled(false);
    } else if (k === CONFIG.toggleKey && onMinimalistRoute()) {
      setEnabled(!enabled);
    } else if (k === CONFIG.muteKey && enabled && onMinimalistRoute()) {
      toggleMute();
    }
  }, true);

  window.addEventListener('keyup', (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('input, textarea, [contenteditable="true"]')) return;

    if (e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space') {
      if (isSpaceDown) {
        e.preventDefault();
        e.stopPropagation();
        const was2x = is2xActive;
        isSpaceDown = false;
        stop2xSpeed();

        if (!was2x && settings.spacebarPause && (onMinimalistRoute() || activeVideo())) {
          const vid = activeVideo();
          if (vid) {
            if (vid.paused) vid.play();
            else vid.pause();
          }
        }
      }
    }
  }, true);

  window.addEventListener('blur', () => {
    isSpaceDown = false;
    stop2xSpeed();
  });

  let lastKey = null;
  window._ttVideoListUnhidden = false;
  let lastVideoUrl = location.href;
  let navigatedByLink = false;
  let openedFromModalRoute = isModalSourceRoute();

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && link.href) {
      navigatedByLink = true;
      setTimeout(() => (navigatedByLink = false), 1000);
    }

    if (!isSearchRoute() && e.target.closest('[data-e2e="comment-icon"]')) {
      window._ttVideoListUnhidden = true;
      apply();
    }
  }, true);

  setInterval(() => {
    if (isModalSourceRoute()) {
      openedFromModalRoute = true;
    } else if (!isOnVideoUrl() || onFeedRoute()) {
      openedFromModalRoute = false;
    }

    const key = location.pathname + location.search + '|' + enabled + '|' + commentsOpen() + '|' + hasInlineFeedComments() + '|' + extensionActive + '|' + isProfileVideoModal();
    if (key !== lastKey) {
      lastKey = key;
      apply();
    }
  }, 50);

  setInterval(() => {
    injectStyle();
    if (document.body) markVisibilityTargets();
    if (location.href !== lastVideoUrl) {
      lastVideoUrl = location.href;
      if (navigatedByLink || (!isOnVideoUrl() && !['/foryou', '/following', '/friends'].includes(location.pathname))) {
        window._ttVideoListUnhidden = false;
      }
    }
    if (!isSearchRoute() && document.documentElement.classList.contains(ROOT_CLS)) {
      syncMuteIcon();
      scheduleSyncGeometry();
    }
  }, 500);

  if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
      if (!request || !request.action) return;

      if (request.action === 'GET_STATE') {
        sendResponse({
          enabled,
          autostartEnabled,
          settings,
          seekDuration,
          seekEnabled,
          bgPlaybackEnabled,
          holdSpeedEnabled,
          holdSpeedRate,
          extensionActive,
          isMinimalistRoute: onMinimalistRoute(),
        });
        return true;
      }

      if (request.action === 'SET_EXTENSION_ACTIVE') {
        extensionActive = !!request.value;
        apply();
        sendResponse({ extensionActive });
        return true;
      }

      if (request.action === 'TOGGLE_ENABLED') {
        setEnabled(!enabled);
        sendResponse({ enabled });
        return true;
      }

      if (request.action === 'SET_ENABLED') {
        setEnabled(!!request.value);
        sendResponse({ enabled });
        return true;
      }

      if (request.action === 'UPDATE_ALL') {
        if (typeof request.enabled === 'boolean') enabled = request.enabled;
        if (typeof request.autostartEnabled === 'boolean') autostartEnabled = request.autostartEnabled;
        if (request.settings) settings = { ...settings, ...request.settings };
        if (typeof request.seekDuration === 'number') seekDuration = request.seekDuration;
        if (typeof request.seekEnabled === 'boolean') seekEnabled = request.seekEnabled;
        if (typeof request.bgPlaybackEnabled === 'boolean') {
          bgPlaybackEnabled = request.bgPlaybackEnabled;
          saveBgPlayback();
        }
        if (typeof request.holdSpeedEnabled === 'boolean') holdSpeedEnabled = request.holdSpeedEnabled;
        if (typeof request.holdSpeedRate === 'number') holdSpeedRate = request.holdSpeedRate;
        if (is2xActive && activeSpeedVideo) {
          activeSpeedVideo.playbackRate = holdSpeedRate;
        }
        if (typeof request.extensionActive === 'boolean') extensionActive = request.extensionActive;

        setStorage(STORAGE_KEYS.SETTINGS, settings);
        setStorage(STORAGE_KEYS.AUTOSTART, autostartEnabled);
        setStorage(STORAGE_KEYS.SEEK_DUR, seekDuration);
        setStorage(STORAGE_KEYS.SEEK_ENABLED, seekEnabled);
        setStorage(STORAGE_KEYS.HOLD_SPEED_ENABLED, holdSpeedEnabled);
        setStorage(STORAGE_KEYS.HOLD_SPEED_RATE, holdSpeedRate);
        apply();
        sendResponse({ success: true });
        return true;
      }
    });
  }

  apply();
})();
