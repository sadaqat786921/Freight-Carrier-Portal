import { Tabs as RadixTabs } from "radix-ui"
import type { ComponentProps } from "react"
export default function Tabs(props: ComponentProps<typeof RadixTabs.Root>) {
  return <RadixTabs.Root {...props} />
}
