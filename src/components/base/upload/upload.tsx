import React, { useRef, useState, useEffect, useCallback } from 'react';
import '../../../theme/upload.scss';

export interface UploadProps {
  accept?: string;
  multiple?: boolean;
  /** The maximum number of files that can be uploaded. `0` means no limit. */
  limit?: number;
  /** Fired when the user picks files. Carries the accepted files. */
  onChange?: (files: File[]) => void;
  /** Fired when the selected files exceed `limit`. Carries the rejected files and the limit. */
  onExceed?: (files: File[], limit: number) => void;
  /** Fired when a file is removed. Carries the url of the removed file and its index. */
  onRemove?: (target: string, index: number) => void;
}

/**
 * Upload — picks files and previews them.
 *
 * The object URLs created for the previews are revoked when a file is removed
 * and when the component unmounts.
 */
const SUpload: React.FC<UploadProps> = ({
  accept = '*',
  multiple = false,
  limit = 3,
  onChange,
  onExceed,
  onRemove,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileList, setFileList] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const urlsRef = useRef<string[]>([]);

  const revoke = useCallback((url: string) => {
    URL.revokeObjectURL(url);
    urlsRef.current = urlsRef.current.filter((item) => item !== url);
  }, []);

  useEffect(() => {
    return () => {
      urlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      urlsRef.current = [];
    };
  }, []);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target as HTMLInputElement;
    const files = input.files;
    if (!files || files.length === 0) return;

    const selected = Array.from(files);

    if (limit > 0 && fileList.length + selected.length > limit) {
      setMessage(`最多只能上传 ${limit} 个文件`);
      // The rejected files and the limit itself — not the current count.
      onExceed?.(selected, limit);
      return;
    }

    setMessage('');
    onChange?.(selected);

    const newUrls: string[] = [];
    selected.forEach((file) => {
      const url = URL.createObjectURL(file);
      newUrls.push(url);
    });
    urlsRef.current = [...urlsRef.current, ...newUrls];
    setFileList([...fileList, ...newUrls]);

    // Allow the same file to be picked again — the file list is reset once the
    // consumer had the chance to read it.
    setTimeout(() => {
      input.value = '';
    }, 0);
  };

  const handleRemove = (index: number) => {
    const url = fileList[index];
    if (url) revoke(url);
    const newList = [...fileList];
    newList.splice(index, 1);
    setFileList(newList);
    onRemove?.(url, index);
  };

  return (
    <div className="sw-upload">
      <input
        ref={inputRef}
        type="file"
        className="sw-upload__input"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
      />
      <div className="sw-upload__trigger" onClick={handleClick}>
        <span className="sw-upload__icon">+</span>
      </div>
      <span className="sw-upload__tip">点击上传</span>
      {message && <span className="sw-upload__message">{message}</span>}
      {fileList.length > 0 && (
        <div className="sw-upload__list">
          {fileList.map((url, index) => (
            <div key={url} className="sw-upload__item">
              <img src={url} alt="" />
              <span className="sw-upload__remove" onClick={() => handleRemove(index)}>✕</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SUpload;
