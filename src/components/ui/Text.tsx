import type { ComponentProps } from "react"
type Props = ComponentProps<"p"> & {
  as?: "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}
export default function Text({ as: Component = "p", ...props }: Props) {
  return <Component {...props} />
}
