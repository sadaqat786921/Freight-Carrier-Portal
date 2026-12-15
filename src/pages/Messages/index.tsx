import MessagesView from "@/components/common/Messages/MessagesView"
import useMessagesData from "@/hooks/useMessagesData"
export default function Messages() {
  const data = useMessagesData()
  return <MessagesView data={data} />
}
