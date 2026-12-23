import { Button } from "@/components/ui/button";
import { Id } from "../../../../convex/_generated/dataModel";

interface ThreadProps {
    messageId: Id<"messages">
    onClose: () => void
}

export const Thread = ({messageId, onClose}: ThreadProps) => {
    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center p-4 border-b">
                <p>Thread</p>
                <Button></Button>
            </div>
        </div>
    )
}