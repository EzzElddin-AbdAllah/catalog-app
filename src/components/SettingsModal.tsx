import { useEffect, useRef } from "react";

interface Settings {
  searchDelayEnabled: boolean;
  categoryDelayEnabled: boolean;
  dataLoadingDelayEnabled: boolean;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
}

const SettingsModal = ({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
}: SettingsModalProps) => {
  const firstInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  const handleSave = () => {
    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      onClick={handleBackdropClick}>
      <div className="w-full max-w-md mx-4 bg-gray-800 rounded-lg shadow-lg">
        <div className="p-6">
          <h2 className="mb-6 text-xl font-semibold text-gray-100">
            Performance Settings
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="search-delay"
                className="text-gray-200 cursor-pointer">
                Enable search delay
              </label>
              <input
                ref={firstInputRef}
                id="search-delay"
                type="checkbox"
                checked={settings.searchDelayEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    searchDelayEnabled: e.target.checked,
                  })
                }
                className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
              />
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor="category-delay"
                className="text-gray-200 cursor-pointer">
                Enable category filter delay
              </label>
              <input
                id="category-delay"
                type="checkbox"
                checked={settings.categoryDelayEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    categoryDelayEnabled: e.target.checked,
                  })
                }
                className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
              />
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor="data-delay"
                className="text-gray-200 cursor-pointer">
                Enable data loading delay
              </label>
              <input
                id="data-delay"
                type="checkbox"
                checked={settings.dataLoadingDelayEnabled}
                onChange={(e) =>
                  onSettingsChange({
                    ...settings,
                    dataLoadingDelayEnabled: e.target.checked,
                  })
                }
                className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handleCancel}
              className="px-4 py-2 text-gray-200 transition bg-gray-700 rounded-md outline-none hover:bg-gray-600 focus:ring-2 focus:ring-blue-500">
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-white transition bg-blue-600 rounded-md outline-none hover:bg-blue-700 focus:ring-2 focus:ring-blue-500">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
