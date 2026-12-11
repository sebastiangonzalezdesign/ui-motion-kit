let scrollLockCount = 0;
let overflowBeforeScrollLock = '';

export const acquireBodyScrollLock = () => {
  if (scrollLockCount === 0) {
    overflowBeforeScrollLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  scrollLockCount += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    scrollLockCount = Math.max(0, scrollLockCount - 1);

    if (scrollLockCount === 0) {
      document.body.style.overflow = overflowBeforeScrollLock;
    }
  };
};
