import { useEffect, useState, type Dispatch, type SetStateAction } from "react"

/** Hydrate editable screen state when an API snapshot replaces its mock fallback. */
export default function useDataState<T>(
  data: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState(data)
  useEffect(() => {
    setValue(data)
  }, [data])
  return [value, setValue]
}
