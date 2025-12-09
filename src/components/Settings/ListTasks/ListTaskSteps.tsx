import { CheckBadgeIcon, TrashIcon } from "@heroicons/react/24/outline";
import type { TasksWithAllInfo } from "../../../types/types";

export default function ListTaskSteps({ 
    stepObj,
    sIndex,
    tIndex,
    completeStep,
    deleteStep,
    task
} : {
    stepObj: {
        stepContent: string;
        is_completed: boolean; 
    },
    task: TasksWithAllInfo
    sIndex: number,
    tIndex: number,
    completeStep: (indexTask: number, indexStep: number) => Promise<void>,
    deleteStep: (indexTask: number, indexStep: number) => Promise<void>
}) {
    return (
        <div className="flex items-center gap-2 w-full md:w-3/4">
            <div className="h-[50px] w-3/4 
                flex items-center justify-between gap-4 p-6 rounded-2xl 
                bg-[#020617]/10 border border-(--secondary-color)/20 
                relative overflow-hidden flex-1"
            >
                <div className="blur-md absolute inset-0 bg-linear-to-br z-0 from-(--primary-color)/2 to-transparent pointer-events-none"></div>

                <div className="z-1">
                    <h3 className={`${stepObj.is_completed && 'line-through'} text-(--secondary-color) z-1 relative`}>{sIndex + 1}. {stepObj.stepContent}</h3>
                </div>
            </div>
            <button className="
                relative
                z-1
                flex justify-center items-center
                p-3 w-[50px] rounded-lg
                bg-(--primary-color)/10
                border border-(--secondary-color)/30
                backdrop-blur-md                           
                text-(--secondary-color) font-semibold
                transition-all duration-300 ease-in-out
                hover:scale-105"
                onClick={() => {deleteStep(tIndex, sIndex)}}
            >
                <TrashIcon className="w-6 h-6" />
            </button>
            {!task.is_completed && <button className="
                relative
                z-1
                flex justify-center items-center
                p-3 w-[50px] rounded-lg
                bg-(--primary-color)/10
                border border-(--secondary-color)/30
                backdrop-blur-md
                text-(--secondary-color) font-semibold
                transition-all duration-300 ease-in-out
                hover:scale-105"
                onClick={() => completeStep(tIndex, sIndex)}
            >
                <CheckBadgeIcon className="w-6 h-6" />
            </button>}  
        </div>
    )
}