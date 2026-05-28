import { useRef } from 'react'
import { RichEditor, RichToolbar } from 'react-native-pell-rich-editor'

export const RichEditorPanel = ({ value, onChange }) => {
  const ref = useRef(null)

  return (
    <>
      <RichToolbar
        editor={ref}
        actions={[
          'bold','italic','underline',
          'foreColor','unorderedList','orderedList'
        ]}
      />
      <RichEditor
        ref={ref}
        initialContentHTML={value}
        onChange={onChange}
        style={{ minHeight: 150 }}
      />
    </>
  )
}
