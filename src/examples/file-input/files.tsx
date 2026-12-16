import {
  FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList,
  formatFileSize,
} from '@ui-sdk/react/file-input';
import { CloudUpload, FileText, X } from 'lucide-react';

export const meta = {
  order: 2,
  label: '已有文件',
  note: '已选的文件排成一张表，大小由文件本身算出来；移除按钮真的把这一行从值里拿掉。',
};

const delivered = new File([new Uint8Array(2_400_000)], '设计交付-v3.pdf', { type: 'application/pdf' });
const cover = new File([new Uint8Array(812_000)], '封面-深色.png', { type: 'image/png' });

export default function FileInputFiles() {
  return (
    <div className="file-input-demo">
      <FileInput multiple defaultValue={[delivered, cover]}>
        <FileInputDropzone>
          <CloudUpload aria-hidden="true" />
          <p className="file-dropzone-title">继续拖入文件</p>
          <p className="file-dropzone-hint">单个文件不超过 25 MB。</p>
        </FileInputDropzone>
        <FileInputList aria-label="待上传的文件">
          <FileInputItem>
            {({ file }) => (
              <>
                <FileText aria-hidden="true" />
                <span className="file-name">{file.name}</span>
                <span className="file-size">{formatFileSize(file.size)}</span>
                <FileInputItemRemove>
                  <X aria-hidden="true" />
                </FileInputItemRemove>
              </>
            )}
          </FileInputItem>
        </FileInputList>
      </FileInput>
    </div>
  );
}
