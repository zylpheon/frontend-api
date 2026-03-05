export function useToast() {
  const show = (message, type = 'success') => {
    window.dispatchEvent(new CustomEvent('show-toast', { detail: { message, type } }))
  }
  return { show }
}
