import { FileInput, FileInputDropzone, FileInputTrigger } from '@ui-sdk/react/file-input';
import { CloudUpload } from 'kubai-icons-react/line';

export const meta = {
  order: 1,
  label: '拖入或选择',
  note: '拖放区和“从本地选择”是同一个入口；松手之前页面不跳，规则先在本地过一遍。',
};

export default function FileInputDropzoneExample({
  multiple = true, disabled = false,
}: {
  multiple?: boolean;
  disabled?: boolean;
}) {
  return (
    <div className="file-input-demo">
      <FileInput multiple={multiple} disabled={disabled} name="attachments" accept="application/pdf,image/png">
        <FileInputDropzone>
          <CloudUpload trigger="auto" />
          <p className="file-dropzone-title">把文件拖到这里</p>
          <p className="file-dropzone-hint">或者<FileInputTrigger>从本地选择</FileInputTrigger>，支持 PDF 和 PNG。</p>
        </FileInputDropzone>
      </FileInput>
    </div>
  );
}
