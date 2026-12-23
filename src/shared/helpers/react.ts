export function mergeRefs<Instance>(
  refs: (React.RefObject<Instance> | React.Ref<Instance> | undefined | null)[]
): React.RefCallback<Instance> {
  return (value) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(value)
      } else if (ref !== null && ref !== undefined) {
        ref.current = value
      }
    }
  }
}
