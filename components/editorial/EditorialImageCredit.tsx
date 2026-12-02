import type { EditorialImageCaption } from "@/lib/editorial/article-editorial";

export function EditorialImageCredit({ caption }: { caption: EditorialImageCaption }) {
  return <>
    {caption.credit}{caption.license ? ` · ${caption.license}` : ""}
    {caption.sourceUrl ? <> · <a href={caption.sourceUrl} target="_blank" rel="noreferrer">Nguồn ảnh</a></> : null}
    {caption.licenseUrl ? <> · <a href={caption.licenseUrl} target="_blank" rel="noreferrer">Giấy phép</a></> : null}
  </>;
}
