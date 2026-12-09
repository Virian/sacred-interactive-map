import { useState, useCallback, type SyntheticEvent } from 'react';

const useCopyLinkToClipboard = () => {
  const [isClipboardInfoOpen, setIsClipboardInfoOpen] = useState(false);
  const [clipboardInfoSeverity, setClipboardInfoSeverity] = useState<
    'success' | 'error'
  >('error');

  const copyLinkToClipboard = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setClipboardInfoSeverity('success');
      setIsClipboardInfoOpen(true);
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      setClipboardInfoSeverity('error');
      setIsClipboardInfoOpen(true);
    }
  }, []);

  const handleClipboardInfoClose = useCallback(
    (_event?: SyntheticEvent | Event | null, reason?: string) => {
      if (reason === 'clickaway') {
        return;
      }

      setIsClipboardInfoOpen(false);
    },
    [],
  );

  return {
    isClipboardInfoOpen,
    clipboardInfoSeverity,
    copyLinkToClipboard,
    handleClipboardInfoClose,
  };
};

export default useCopyLinkToClipboard;
