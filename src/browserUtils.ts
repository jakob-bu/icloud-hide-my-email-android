import browser from 'webextension-polyfill';

export const isFirefox = browser.runtime
  .getURL('')
  .startsWith('moz-extension://');

// Firefox for Android (including forks such as IronFox) does not implement
// the contextMenus or notifications APIs. Calling them throws and can prevent
// the rest of the background script from loading.
export const supportsContextMenus =
  typeof browser.contextMenus?.create === 'function';

export const supportsNotifications =
  typeof browser.notifications?.create === 'function';

export const getIsAndroid = async (): Promise<boolean> => {
  try {
    const { os } = await browser.runtime.getPlatformInfo();
    if (os === 'android') {
      return true;
    }
  } catch {
    // getPlatformInfo is unavailable outside an extension context
  }
  return /Android/i.test(navigator.userAgent);
};
