import { FileInput, FileInputDropzone, formatFileSize } from '@ui-sdk/react/file-input';
import { CloudUpload } from 'kubai-icons-react/line';
import { useState } from 'react';

export const meta = {
  order: 3,
  label: '拒绝文件',
  note: '超过 10 MB 的文件不进值，只在旁边留一句话；提示是应用写的，不是组件画的。',
};

export default function FileInputRejected() {
  // A rejection is reported through `onReject`, not rendered by the SDK: the
  // file never joins the value, so the message is the app's own line.
  const [rejection, setRejection] = useState('合同扫描.pdf · 12.4 MB，超过 10 MB 上限，已拒绝。');

  return (
    <div className="file-input-demo">
      <FileInput
        accept=".pdf"
        maxSize={10 * 1024 * 1024}
        onReject={([first]) => {
          if (first) setRejection(`${first.file.name} · ${formatFileSize(first.file.size)}，超过 10 MB 上限，已拒绝。`);
        }}
      >
        <FileInputDropzone>
          <CloudUpload trigger="auto" />
          <p className="file-dropzone-title">只收 PDF</p>
          <p className="file-dropzone-hint">超过 10 MB 的文件会在这里被拦下。</p>
        </FileInputDropzone>
        <p className="field-error" role="status">{rejection}</p>
      </FileInput>
    </div>
  );
}
