// focused elements that already handle enter themselves
const HANDLES_ENTER = 'a[href], area[href], button, input, textarea, select, summary'

addEventListener('keydown', event => {
  if(event.key !== 'Enter')
    return

  if(event.shiftKey || event.ctrlKey || event.altKey || event.metaKey)
    return

  // the page already dealt with this keypress
  if(event.defaultPrevented)
    return

  // the real target, even inside an open shadow root
  const target = event.composedPath()[0]

  if(target?.isContentEditable || target?.matches?.(HANDLES_ENTER))
    return

  const selection = getSelection()

  // a collapsed selection is just a caret, nothing is highlighted
  if(!selection || selection.isCollapsed)
    return

  const elementWithSelection = selection.anchorNode?.parentElement

  if(!elementWithSelection)
    return

  event.preventDefault()
  elementWithSelection.click()
  selection.removeAllRanges()
})
