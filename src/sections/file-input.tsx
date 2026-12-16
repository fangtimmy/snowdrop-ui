import {
  FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove, FileInputList,
  FileInputTrigger, formatFileSize,
} from '@ui-sdk/react/file-input';
import { CloudUpload, FileText, X } from 'lucide-react';
import { useState } from 'react';
import { Demo, Snippet } from './parts';

/** The `file-input` demo. The section frame, the note and the order come
 *  from `meta`; the gallery and the single-component page render the same code. */
export const meta = {
  id: 'file-input',
  group: '输入',
  order: 22,
  title: '文件上传',
  note: '选择一个或拖进来，文件先在本地过一遍规则；和输入框的区别是值是一组文件，不是一段文字。',
};

/** The two files the gallery starts with. Real `File`s, so the sizes below are
 *  measured from them and the remove button actually removes one. */
const delivered = new File([new Uint8Array(2_400_000)], '设计交付-v3.pdf', { type: 'application/pdf' });
const cover = new File([new Uint8Array(812_000)], '封面-深色.png', { type: 'image/png' });

export default function Demo_file_input() {
  // A rejection is reported through `onReject`, not rendered by the SDK: the
  // file never joins the value, so the message is the app's own line.
  const [rejection, setRejection] = useState('合同扫描.pdf · 12.4 MB，超过 10 MB 上限，已拒绝。');

  return (
    <>
          <Demo label="拖入或选择">
            <div className="file-input-demo">
              <FileInput multiple name="attachments">
                <FileInputDropzone>
                  <CloudUpload aria-hidden="true" />
                  <p className="file-dropzone-title">把文件拖到这里</p>
                  <p className="file-dropzone-hint">或者<FileInputTrigger>从本地选择</FileInputTrigger>，支持 PDF 和 PNG。</p>
                </FileInputDropzone>
              </FileInput>
            </div>
          </Demo>
          <Demo label="已有两个文件">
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
          </Demo>
          <Demo label="不合规的文件被拒绝">
            <div className="file-input-demo">
              <FileInput
                accept=".pdf"
                maxSize={10 * 1024 * 1024}
                onReject={([first]) => {
                  if (first) setRejection(`${first.file.name} · ${formatFileSize(first.file.size)}，超过 10 MB 上限，已拒绝。`);
                }}
              >
                <FileInputDropzone>
                  <CloudUpload aria-hidden="true" />
                  <p className="file-dropzone-title">只收 PDF</p>
                  <p className="file-dropzone-hint">超过 10 MB 的文件会在这里被拦下。</p>
                </FileInputDropzone>
                <p className="field-error" role="status">{rejection}</p>
              </FileInput>
            </div>
          </Demo>
          <Snippet code={`import {
  FileInput, FileInputDropzone, FileInputItem, FileInputItemRemove,
  FileInputList, FileInputTrigger, formatFileSize,
} from "@ui-sdk/react/file-input";

export const Attachments = () => (
  <FileInput name="attachments" multiple maxSize={10 * 1024 * 1024}>
    <FileInputDropzone>
      <p>把文件拖到这里</p>
      <FileInputTrigger>从本地选择</FileInputTrigger>
    </FileInputDropzone>
    <FileInputList aria-label="待上传的文件">
      <FileInputItem>
        {({ file }) => (
          <>
            <span className="file-name">{file.name}</span>
            <span className="file-size">{formatFileSize(file.size)}</span>
            <FileInputItemRemove>移除</FileInputItemRemove>
          </>
        )}
      </FileInputItem>
    </FileInputList>
  </FileInput>
);`} />
        
    </>
  );
}
