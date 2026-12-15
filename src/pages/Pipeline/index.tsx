import PipelineView from "@/components/common/Pipeline/PipelineView"
import usePipelineData from "@/hooks/usePipelineData"
export default function Pipeline() {
  const data = usePipelineData()
  return <PipelineView data={data} />
}
